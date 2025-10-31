

export default function SideBar() {
  return (
    <div    className="
        fixed top-0 right-0
        h-full w-80
        bg-white shadow-lg border-l border-gray-200
        z-50
        flex flex-col
        p-4
      ">
        <div className="flex flex-col">
            <button onClick={() => console.log("clicou")}>Pointer 1</button>
            <p>Menu 2</p>
            <p>Menu 3</p>
        </div>

    </div>
  )
}
