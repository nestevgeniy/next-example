import { postTweet } from '../../server-actions/post-tweet';

export default function TweetForm() {
  return (
    <form className="flex flex-col gap-4 ml-20 mr-20" action={postTweet}>
      <textarea name="tweet" rows={3} className="w-full p-2 border border-gray-300 rounded-md" />
      <button type="submit" className="bg-blue-500 text-white p-2 rounded-md">Tweet</button>
    </form>
  );
}