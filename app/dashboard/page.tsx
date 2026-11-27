import { auth } from "@clerk/nextjs/server";
import { UserButton } from "@clerk/nextjs";
import { Suspense } from "react";

export default async function Dashboard() {
  await auth.protect();

  return (
    <main>
      <header className="flex justify-end p-6">
        <Suspense>
          <UserButton />
        </Suspense>
      </header>
      <h1>Dashboard</h1>
    </main>
  );
}
