import React from 'react'

const index = (props) => {
    const {
        pageTitle,
    } = props;
    return (
        <div className="nav_header">
            <h2>{pageTitle ? pageTitle : 'Default'}</h2>
            <p>
                <span>Home </span>
                <span>/</span>
                <span> {pageTitle ? pageTitle : 'Default'} </span>
            </p>
        </div>
    )
}

export default index;
