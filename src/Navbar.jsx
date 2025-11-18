import React from 'react'

export default function navbar() {
    return (<>




        <nav class="navbar navbar-expand-lg  text-white fs-3">
            <div className="container">
                <a className="navbar-brand text-white fs-2 fw-bold" href="/head"> START FRAMEWORK</a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav ms-auto mb-2  mb-lg-0" />
                    <li className="nav-item ">
                        <a className="nav-link me-4" href="/home">Home</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link active  me-4" aria-current="page" href="/about">About</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link  me-4" href="/services">Services</a>
                    </li>



                    <li className="nav-item dropdown">

                        <ul className="dropdown-menu">
                            <li><a className="dropdown-item" href="#">Action</a></li>
                            <li><a className="dropdown-item" href="#">Another action</a></li>
                            <li><hr className="dropdown-divider" /></li>
                            <li><a className="dropdown-item" href="#">Something else here</a></li>
                        </ul>
                    </li>

                </div>
            </div>
        </nav>










    </>

    )
}
