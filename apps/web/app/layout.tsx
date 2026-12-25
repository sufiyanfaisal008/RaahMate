import type {Metadata} from 'next';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/800.css';
import '@fontsource/noto-sans-arabic/400.css';
import 'maplibre-gl/dist/maplibre-gl.css';
import './globals.css';
export const metadata:Metadata={title:'RaahMate | Online or offline, keep moving',description:'Offline-first fictional Karachi transport demonstration',manifest:'/manifest.webmanifest',icons:{icon:'/icon.svg'}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}

