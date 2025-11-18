import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook } from "@fortawesome/free-brands-svg-icons"
import { faTwitter } from "@fortawesome/free-brands-svg-icons"
import { faLinkedin } from "@fortawesome/free-brands-svg-icons"
import { faGlobe } from "@fortawesome/free-solid-svg-icons"
import img from "../src/assets/avataaars (1).svg"

export default function c() {
    return (<>








      <div className="chiled  text-center d-flex justify-content-center align-items-center flex-column vh-100  text-white  py-5">
              <img src= {img} alt='' className='img1 my-3'/>
            <h1 className=" chiled2 text-white  fw-bold  my-5 pe-5"> START FRAMEWORK</h1>
            <p className='fs-5 text-white'>Graphic Artist - Web Designer - Illustrator</p>

           

            


        </div>

    

        <div className=" item1  text-white ">
            <div className="container">
                <div className="row">
                    <div className="col-md-3">
                        <h1>LOCATION</h1>
                        <p>2215 John Daniel Drive</p>
                        <p>Clark, MO 65243</p>

                    </div>

                    <div className="col-md-4">
                        <h1>AROUND THE WEB</h1>
                        <div className=" d-flex justify-content-center align-items-center flex-row ">
                            <div className="item6 me-4 border border-white border-2 rounded-5">
                                <FontAwesomeIcon icon={faFacebook} size='1x'  className=' ' />

                            </div>
                            <div className="item6 me-4 border border-white border-2 rounded-5 rounded-5">
                                <FontAwesomeIcon icon={faTwitter} size='1x' className='' />

                            </div>
                            <div className=" item6 me-4 border border-white border-2 rounded-5 rounded-5">
                                <FontAwesomeIcon icon={faLinkedin}  size='1x' className='' />


                            </div>
                            <div className="item6 me-4 border border-white border-2 rounded-5 rounded-5">
                                <FontAwesomeIcon icon={faGlobe}  size='1x' className='' />
                            </div>

                        </div>













                    </div>

                    <div className="col-md-5">
                        <h1>AROUND FREELANCER</h1>
                        <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>


                    </div>


                </div>
            </div>
        </div>


  </>  )
}
