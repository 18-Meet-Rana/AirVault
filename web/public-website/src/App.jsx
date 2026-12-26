import { useState } from 'react'
import { Button, Footer, Header, Input, Modal } from '@airvault/shared-ui'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

function App() {
  const [email, setEmail] = useState('')
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header links={links} />
      <main id="home">
        <section className="mx-auto grid min-h-[65vh] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-sky-700">
              AirVault · Public website
            </p>
            <h1 className="mt-4 max-w-2xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              Secure storage, thoughtfully designed.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              A clearer, more confident way to keep the things that matter safe.
              Get in touch with our team to find the right solution for you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={() => setModalOpen(true)}>Talk to our team</Button>
              <Button variant="secondary" onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>
                Explore services
              </Button>
            </div>
          </div>
          <div className="rounded-3xl border border-sky-100 bg-gradient-to-br from-sky-100 via-white to-indigo-100 p-8 shadow-sm sm:p-12">
            <div className="mx-auto max-w-sm">
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-sky-700 text-2xl font-bold text-white shadow-lg shadow-sky-900/15">
                A
              </div>
              <h2 className="mt-8 text-2xl font-semibold text-slate-900">Stay in the know</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Leave your email and our team will be in touch.
              </p>
              <form className="mt-6 space-y-4" onSubmit={(event) => event.preventDefault()}>
                <Input
                  label="Email address"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  required
                />
                <Button type="submit" className="w-full">Get in touch</Button>
              </form>
            </div>
          </div>
        </section>
        <section id="services" className="border-y border-slate-200 bg-white px-4 py-14 text-center sm:px-6">
          <h2 className="text-2xl font-semibold text-slate-900">Storage that works for you</h2>
          <p id="about" className="mx-auto mt-3 max-w-2xl text-slate-600">
            Thoughtful service, secure spaces, and a team ready to help you get started.
          </p>
        </section>
      </main>
      <Footer links={links} />
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Let’s find the right solution"
        actions={<Button onClick={() => setModalOpen(false)}>Got it</Button>}
      >
        <p>Our contact details will be shared here once they are confirmed.</p>
      </Modal>
    </div>
  )
}

export default App
