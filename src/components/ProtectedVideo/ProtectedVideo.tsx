
import { useAuth } from "../../auth/useAuth";
import VideoPlayer from "../VideoPlayer/VideoPlayer";
import "./ProtectedVideo.css";

export default function ProtectedVideo({ videoId }: { videoId: string }) {
  const { isLoggedIn } = useAuth();

  if (!isLoggedIn) {
    return (
      <div className="gate">
        <h2 className="gate-title">Sign in required</h2>
        <p className="gate-subtitle">
          Please login to join the livestream and capture viewing events.
        </p>
      </div>
    );
  }

  return <VideoPlayer videoId={videoId} />;
}
