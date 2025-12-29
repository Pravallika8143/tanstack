import { createFileRoute} from '@tanstack/react-router'
// import Counter from '@/routes/counter/counter'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <div className="border border-2 m-3 p-3 text-2xl rounded">
    <div className='font-bold text-3xl'>
      <h1>Edupoly</h1>
    </div>
    <div className="m-3 p-3 d-flex ">

    </div>
    </div>
  )
}
