
// import { useState } from 'react'
import SectionTitle from '../common/SectionTitle'
// import ProjectVideoModal from './ProjectVideoModal'

const ProjectVideoThumbnail = () => {
  // const [open, setOpen] = useState(false)

  return (
    <>
      <section className="px-4">
        <div className="container mx-auto  group sectionSpaceBorder">
          <div className="text-center">
            <SectionTitle 
              title="Explore Our Projects" 
              border_b={true}/>
          </div>

          <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-2xl border border-[var(--border-subtle)]">
            <iframe 
              src="https://www.youtube.com/embed/fM98yvsfH04?loop=1&mute=1&playlist=fM98yvsfH04&controls=1&rel=0" 
              title="Explore Promise Assets Limited Real Estate Projects" 
              loading="lazy"
              className="absolute top-0 left-0 w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>
      {/* {
        open && (
          <ProjectVideoModal open={open} onOpenChange={setOpen} />
        )
      } */}
    </>
  )
}

export default ProjectVideoThumbnail
