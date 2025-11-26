import logo from '../../assets/logo.png'

const Logo = ({className}) => {
  return (
    <div className=''>
      <div className="logo flex items-center ">
         <img src={logo} alt="" />
         <h1 className={`${className} font-bold text-2xl -ml-3 mt-2`}>ZapShift</h1>
      </div>
    </div>
  )
}

export default Logo