'use server';

export async function postTweet(formData: FormData) {
  const tweet = formData.get('tweet');
  console.log(tweet);
}
