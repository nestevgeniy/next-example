import { type TweetType } from "@/shared/types/tweet.interface";
import Link from "next/link";
import { rootPagesConfig } from "@/app/config/pages.config";

interface Props {
  tweet: TweetType;
}

export default function Tweet({ tweet }: Props) {
  return (
    <div className="border border-gray-300 rounded-md p-4">
      <h1 className="text-lg font-bold">
        <Link href={rootPagesConfig.profileServer(tweet.author)}>@{tweet.author}</Link>
      </h1>
      <p className="text-sm text-gray-500">{tweet.text}</p>
      <p className="text-xs text-gray-500">{tweet.createdAt.toISOString()}</p>
    </div>
  );
}
