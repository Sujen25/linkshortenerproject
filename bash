#!/usr/bin/env bash
set -u

files_dir="${1:-files}"
case "$files_dir" in
  /*|./*|../*) ;;
  *) files_dir="./$files_dir" ;;
esac

if [[ ! -d "$files_dir" ]]; then
  printf 'Error: directory not found: %s\n' "$files_dir" >&2
  exit 1
fi

declare -a files=()
declare -a file_types=()
declare -a directories=()
declare -A seen_types=()
declare -A destination_by_type=()

while IFS= read -r -d '' file; do
  files+=("$file")

  name=${file##*/}
  if [[ "$name" == *.* && "$name" != *. ]]; then
    file_type=${name##*.}
    if [[ "$name" == .* && "$name" != *.*.* ]]; then
      file_type="[no extension]"
    fi
  else
    file_type="[no extension]"
  fi

  if [[ -z ${seen_types["$file_type"]+present} ]]; then
    seen_types["$file_type"]=1
    file_types+=("$file_type")
  fi
done < <(find "$files_dir" -maxdepth 1 -type f -print0)

if [[ ${#files[@]} -eq 0 ]]; then
  printf 'No files found in %s.\n' "$files_dir"
  exit 0
fi

shopt -s dotglob nullglob
for path in "$files_dir"/*; do
  if [[ -d "$path" && ! -L "$path" ]]; then
    directories+=("$path")
  fi
done
shopt -u dotglob nullglob

for file_type in "${file_types[@]}"; do
  printf '\nFile type: %s\n' "$file_type"

  for index in "${!directories[@]}"; do
    printf '  %d) Use existing directory: %s\n' \
      "$((index + 1))" "${directories[$index]##*/}"
  done

  create_option=$((${#directories[@]} + 1))
  printf '  %d) Create a directory for this file type\n' "$create_option"

  while true; do
    read -r -p 'Choose a destination: ' choice

    if [[ "$choice" =~ ^[0-9]+$ ]]; then
      choice_number=$((10#$choice))

      if (( choice_number >= 1 && choice_number <= ${#directories[@]} )); then
        destination_by_type["$file_type"]="${directories[$((choice_number - 1))]}"
        break
      elif (( choice_number == create_option )); then
        default_name="$file_type"
        if [[ "$file_type" == "[no extension]" ]]; then
          default_name="no_extension"
        fi

        while true; do
          read -r -p "New directory name [$default_name]: " directory_name
          directory_name=${directory_name:-$default_name}

          if [[ -z "$directory_name" || "$directory_name" == */* ||
                "$directory_name" == "." || "$directory_name" == ".." ]]; then
            printf 'Enter a valid directory name (not a path).\n'
            continue
          fi

          destination="$files_dir/$directory_name"
          if [[ -e "$destination" || -L "$destination" ]]; then
            if [[ -d "$destination" && ! -L "$destination" ]]; then
              printf 'That directory already exists; using it.\n'
              destination_by_type["$file_type"]="$destination"
              break
            fi
            printf 'That name already exists and is not a usable directory.\n'
            continue
          fi

          destination_by_type["$file_type"]="$destination"
          break
        done
        break
      fi
    fi

    printf 'Choose one of the listed numbers.\n'
  done
done

for file_type in "${file_types[@]}"; do
  mkdir -p -- "${destination_by_type[$file_type]}" || exit 1
done

failed=0
for file in "${files[@]}"; do
  name=${file##*/}
  if [[ "$name" == *.* && "$name" != *. ]]; then
    file_type=${name##*.}
    if [[ "$name" == .* && "$name" != *.*.* ]]; then
      file_type="[no extension]"
    fi
  else
    file_type="[no extension]"
  fi

  destination="${destination_by_type[$file_type]}"
  target="$destination/$name"

  if [[ -e "$target" || -L "$target" ]]; then
    printf 'Skipped (destination already exists): %s\n' "$target" >&2
    failed=1
  elif ! mv -- "$file" "$destination/"; then
    printf 'Failed to move: %s\n' "$file" >&2
    failed=1
  fi
done

if (( failed )); then
  printf 'Organization finished with errors; some files were not moved.\n' >&2
  exit 1
fi

printf 'Files organized successfully.\n'