import { useAuth } from "../auth/useAuth";
import VideoPlayer from "./VideoPlayer";

export default function ProtectedVideo({ videoId }: { videoId: string }) {
  const { isLoggedIn } = useAuth();

  if (!isLoggedIn) {
    return (
      <div className="gate">
        <h2 style={{margin:0}}>Sign in required</h2>
        <p style={{marginTop:10}}>Please login to join the livestream and capture viewing events.</p>
      </div>
    );
  }

  return <VideoPlayer videoId={videoId} />;
}
