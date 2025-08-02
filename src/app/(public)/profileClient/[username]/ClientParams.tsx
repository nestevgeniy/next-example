'use client';

import { useParams } from "next/navigation";

export default function ClientParams() {
  const params = useParams<{ username: string }>();
  const { username } = params;

  return (
    <div>
      <h1>Client Params</h1>
      <p>Username: {username}</p>
    </div>
  );
}