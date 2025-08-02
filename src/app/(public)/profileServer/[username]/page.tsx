import { tweets } from "@/shared/data/tweets.data";

type ProfilePageProps = {
  params: Promise<{ username: string }>;
};

export async function generateMetadata({ params }: ProfilePageProps) {
  const { username } = await params;
  return {
    title: `Profile @${username}`,
    description: `Profile page for ${username}`,
  };
}

export default async function ProfilePage({ params }: ProfilePageProps) {
  const { username } = await params;
  const user = tweets.find((tweet) => tweet.author === username);
  if (!user) {
    return <div className="flex justify-center items-center text-2xl font-bold h-20">User not found</div>;
  }

  return (
    <div className="flex flex-col gap-4 p-16 max-h-[900px] overflow-y-auto">
      <h1 className="text-2xl font-bold text-center">Profile</h1>
      <h2 className="text-lg font-bold text-center">@{user?.author}</h2>
      <p className="text-sm text-gray-500 text-center">{user?.text}</p>
      <p className="text-xs text-gray-500 text-center">{user?.createdAt.toISOString()}</p>
    </div>
  );
}
