import { Link } from "@tanstack/react-router"

export default function Header() {
return (
    // <div >
    //   <ul className="font-bold flex gap-3 text-2xl p-5 mb-5">
    //     <li className="me-5">Edupoly</li>
    //     <Link to='/counter'><li>Counter</li></Link>
    //     <Link to='/todolist'><li>Todolist</li></Link>
    //   </ul>
    // </div>
    <nav className="bg-gray-500 text-white shadow-md m-2 ">
      <ul className="flex gap-6 text-xl font-bold p-5 ">
        <li className="mr-auto text-2xl">Edupoly</li>
        <li>
          <Link to="/counter"
            className="hover:text-yellow-400 transition"
            activeProps={{
              className: 'text-yellow-300',
            }}
          > Counter
          </Link>
        </li>
        <li>
          <Link to="/todolist"
            className="hover:text-yellow-400 transition"
            activeProps={{
              className: 'text-yellow-300',
            }}
          >Todolist
          </Link>
        </li>
      </ul>
    </nav>
  )
}