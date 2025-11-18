import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook } from "@fortawesome/free-brands-svg-icons"
import { faTwitter } from "@fortawesome/free-brands-svg-icons"
import { faLinkedin } from "@fortawesome/free-brands-svg-icons"
import { faGlobe, faPlus } from "@fortawesome/free-solid-svg-icons"
import img2 from "../src/assets/poert1.png"
import img3 from "../src/assets/port2.png"
import img4 from "../src/assets/port3.png"






export default function About() {
    return (<>




        <div className="container">
            <div className="row g-4 my-5">
                <div className=" col-sm-12 col-md-6  col-lg-4  ">



                    <div className=" child10 position-relative">
                        <img src={img2} alt="" className=' child10 rounded-3 w-100' />

                        <div className="layer d-flex justify-content-center align-items-center">
                             <FontAwesomeIcon icon={faPlus} className='text-white '  size='5x' /> 



                        </div>
                    </div>



























                </div>


                <div className=" col-sm-12 col-md-6  col-lg-4">



                    <div className=" child10 position-relative">
                        <img src={img3} alt="" className=' child10 rounded-3 w-100' />

                         <div className="layer d-flex justify-content-center align-items-center">
                             <FontAwesomeIcon icon={faPlus} className='text-white '  size='5x' /> 



                        </div>
                    </div>



























                </div>

                <div className="col-sm-12 col-md-6 col-lg-4 ">



                    <div className=" child10 position-relative">
                        <img src={img4} alt="" className=' child10 rounded-3 w-100' />

                         <div className="layer d-flex justify-content-center align-items-center">
                             <FontAwesomeIcon icon={faPlus} className='text-white '  size='5x' /> 



                        </div>
                    </div>


                </div>



                <div className="col-sm-12 col-md-6 col-lg-4 ">



                    <div className=" child10 position-relative">
                        <img src={img2} alt="" className=' child10 rounded-3 w-100' />

                        <div className="layer d-flex justify-content-center align-items-center">
                             <FontAwesomeIcon icon={faPlus} className='text-white '  size='5x' /> 



                        </div>
                    </div>



























                </div>



                <div className="col-sm-12 col-md-6 col-lg-4 ">



                    <div className=" child10 position-relative">
                        <img src={img3} alt="" className=' child10 rounded-3 w-100' />

                         <div className="layer d-flex justify-content-center align-items-center">
                             <FontAwesomeIcon icon={faPlus} className='text-white '  size='5x' /> 



                        </div>
                    </div>



























                </div>




                <div className="col-sm-12 col-md-6 col-lg-4 ">



                    <div className=" child10 position-relative">
                        <img src={img4} alt="" className=' child10 rounded-3 w-100' />

                          <div className="layer d-flex justify-content-center align-items-center">
                             <FontAwesomeIcon icon={faPlus} className='text-white '  size='5x' /> 



                        </div>
                    </div>



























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
                                <FontAwesomeIcon icon={faFacebook} size='1x' className=' ' />

                            </div>
                            <div className="item6 me-4 border border-white border-2 rounded-5 rounded-5">
                                <FontAwesomeIcon icon={faTwitter} size='1x' className='' />

                            </div>
                            <div className=" item6 me-4 border border-white border-2 rounded-5 rounded-5">
                                <FontAwesomeIcon icon={faLinkedin} size='1x' className='' />


                            </div>
                            <div className="item6 me-4 border border-white border-2 rounded-5 rounded-5">
                                <FontAwesomeIcon icon={faGlobe} size='1x' className='' />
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

