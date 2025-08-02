import Tweet from './Tweet';
import { tweets } from '@/shared/data/tweets.data';
import TweetForm from './TweetForm';

export default function Home() {
  return (
    <>
      <div className="mt-10">
        <h1 className="text-2xl font-bold text-center">Twitter</h1>
      </div>
      <TweetForm />
      <div className="flex flex-col gap-4 p-16 max-h-[900px] overflow-y-auto">
        {tweets.map((tweet) => (
          <Tweet key={tweet.id} tweet={tweet} />
        ))}
      </div>
    </>
  );
}
