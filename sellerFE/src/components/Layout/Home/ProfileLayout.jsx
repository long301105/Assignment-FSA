import Header from '../../../components/Layout/Home/Header';
import Footer from '../../../components/Layout/Home/Footer'

const ProfileLayout = ({children}) =>{
    return (
        <>
          <Header/>

      <div className="bg-gray-100 min-h-screen py-8">
        <div className="max-w-5xl mx-auto bg-white rounded shadow-sm p-8">
          {children}
        </div>
      </div>
      <Footer/>
        </>
    )
}
export default ProfileLayout