import { PlaylistSite } from '../components/playlist-site';

export default function Home() {
  return <PlaylistSite localAudio={process.env.LOCAL_PLAYLIST_AUDIO === '1'} />;
}
