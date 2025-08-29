import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Music, Linkedin, Youtube, Twitter, Instagram } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md space-y-8">
        {/* Logo */}
        <div className="flex justify-center">
          <Image src="/logo.png" alt="Cosmic Knowledge Logo" width={120} height={120} className="rounded-full" />
        </div>

        {/* Tagline */}
        <div className="text-center">
          <p className="text-gray-300 text-lg">Objevte svět znalostí a inspirace</p>
        </div>

        {/* Link Buttons */}
        <div className="space-y-4">
          <Button
            variant="outline"
            className="w-full h-14 text-white border-gray-600 hover:bg-gray-800 hover:border-gray-500 bg-transparent"
            asChild
          >
            <a
              href="https://www.tiktok.com/@vis_to_cz"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3"
            >
              <Music className="w-5 h-5" />
              TikTok
            </a>
          </Button>

          <Button
            variant="outline"
            className="w-full h-14 text-white border-gray-600 hover:bg-gray-800 hover:border-gray-500 bg-transparent"
            asChild
          >
            <a
              href="https://www.instagram.com/vis_to_cz/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3"
            >
              <Instagram className="w-5 h-5" />
              Instagram
            </a>
          </Button>

          <Button
            variant="outline"
            className="w-full h-14 text-white border-gray-600 hover:bg-gray-800 hover:border-gray-500 bg-transparent"
            asChild
          >
            <a
              href="https://www.linkedin.com/in/vis-to-2374b6381/?trk=public-profile-join-page"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3"
            >
              <Linkedin className="w-5 h-5" />
              LinkedIn
            </a>
          </Button>

          <Button
            variant="outline"
            className="w-full h-14 text-white border-gray-600 hover:bg-gray-800 hover:border-gray-500 bg-transparent"
            asChild
          >
            <a
              href="https://www.youtube.com/@Vis_To_Cz"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3"
            >
              <Youtube className="w-5 h-5" />
              YouTube
            </a>
          </Button>

          <Button
            variant="outline"
            className="w-full h-14 text-white border-gray-600 hover:bg-gray-800 hover:border-gray-500 bg-transparent"
            asChild
          >
            <a
              href="https://x.com/vis_to_cz"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3"
            >
              <Twitter className="w-5 h-5" />X (Twitter)
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}
