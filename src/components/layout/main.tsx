type MainProps = {
  children: React.ReactNode
}

const Main = (props: MainProps) => {
  return (
    <main className="flex-1 bg-slate-100 p-6">
      {props.children}
    </main>
  )
}

export default Main
