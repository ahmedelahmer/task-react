import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook } from "@fortawesome/free-brands-svg-icons"
import { faTwitter } from "@fortawesome/free-brands-svg-icons"
import { faLinkedin } from "@fortawesome/free-brands-svg-icons"
import { faGlobe } from "@fortawesome/free-solid-svg-icons"
import React from 'react'

export default function services() {
  return (<>


    <div className="item2   text-center   text-white vh-100 py-5">
    
        <h1 className="item3  fs-1 fw-bold   ">conatct section</h1>
    
      <div className="container">

         <div className="input  fs-5   d-flex justify-content-center flex-column my-5 py-5 ">
          <div className="form-floating mb-3 ">
          <input type="string" className="form-control my-2" id="floatingInput" placeholder="name@example.com"/>
            <label for="floatingInput">userName</label>
        </div>


         <div className="form-floating mb-3">
          <input type="number" className="form-control my-2" id="floatingInput" placeholder="name@example.com"/>
            <label for="floatingInput">userAge</label>
        </div>

        <div className="form-floating mb-3">
          <input type="email" className="form-control my-2" id="floatingInput" placeholder="name@example.com"/>
            <label for="floatingInput">userEmail</label>
        </div>

        <div className="form-floating">
          <input type="password" className="form-control my-" id="floatingPassword" placeholder="Password"/>
            <label for="floatingPassword">userPassword</label>
        </div>

           <button type="button" className=" item4 border-0 rounded-4 my-4 text-white ">send Message</button>

         </div>































      </div>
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




  </>

  )
}
