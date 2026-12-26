import { useState } from 'react'
import { Button, Footer, Header, Input, Modal } from '@airvault/shared-ui'

const links = [
  { label: 'Overview', href: '#home' },
  { label: 'My storage', href: '#storage' },
  { label: 'Account', href: '#account' },
  { label: 'Contact', href: '#contact' },
]

function App() {
  const [email, setEmail] = useState('')
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header links={links} />
      <main id="home" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-sky-700">
            AirVault · Customer portal
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Your space, all in one place.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Manage your storage with confidence. Account tools and service details
            will be available here.
          </p>
          <div id="storage" className="mt-8 flex flex-wrap gap-3">
            <Button onClick={() => setModalOpen(true)}>View account options</Button>
            <Button variant="secondary" onClick={() => document.getElementById('account')?.scrollIntoView({ behavior: 'smooth' })}>
              Update contact email
            </Button>
          </div>
          <div id="account" className="mt-10 max-w-md border-t border-slate-100 pt-8">
            <Input
              label="Account email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
            />
            <p className="mt-2 text-sm text-slate-500">Enter an email to preview the account form.</p>
          </div>
        </section>
      </main>
      <Footer links={links} />
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Account options"
        actions={
          <>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={() => setModalOpen(false)}>Continue</Button>
          </>
        }
      >
        <p>Your account tools will appear here when the portal is connected.</p>
      </Modal>
    </div>
  )
}

export default App
