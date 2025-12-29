import { Link } from "@tanstack/react-router"

export default function Header() {
return (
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
        <li>
          <Link to="/products"
            className="hover:text-yellow-400 transition"
            activeProps={{
              className: 'text-yellow-300',
            }}
          >Products
          </Link>
        </li>
      </ul>
    </nav>
  )
}