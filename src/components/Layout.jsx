import NavBar from './NavBar'

const Layout = ({ children, className }) => {
  return (
    <div className={`${className} bg-cover bg-no-repeat bg-center min-h-256`}>
      <NavBar />
      {children}
    </div>
  )
}

export default Layout
