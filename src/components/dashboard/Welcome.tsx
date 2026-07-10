import { auth } from "@/auth";
export default async function WelcomeSection() {
  const session = await auth();

  return (
    <div>
      <h1 className="text-4xl font-bold">
        Welcome back{", "}
        <span className="text-blue-500">{session?.user.name}</span>
      </h1>
      <p  className="mt-2 text-slate-400">
        Manage, organize and create AI prompts from one place.
      </p>
    </div>
  );
}
