import { useState } from 'react'
import { Button, Footer, Header, Input, Modal } from '@airvault/shared-ui'

const links = [
  { label: 'Overview', href: '#home' },
  { label: 'Customers', href: '#customers' },
  { label: 'Settings', href: '#settings' },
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
            AirVault · Administration
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Operations, with clarity.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Manage customer relationships and service operations from one
            consistent workspace.
          </p>
          <div id="customers" className="mt-8 flex flex-wrap gap-3">
            <Button onClick={() => setModalOpen(true)}>Add a customer</Button>
            <Button variant="secondary" onClick={() => document.getElementById('settings')?.scrollIntoView({ behavior: 'smooth' })}>
              Open settings
            </Button>
          </div>
          <div id="settings" className="mt-10 max-w-md border-t border-slate-100 pt-8">
            <Input
              label="Notification email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="admin@example.com"
              helperText="This form is a shared-component integration preview."
            />
          </div>
        </section>
      </main>
      <Footer links={links} />
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Create customer"
        actions={
          <>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={() => setModalOpen(false)}>Save</Button>
          </>
        }
      >
        <p>Customer management will be connected here.</p>
      </Modal>
    </div>
  )
}

export default App
