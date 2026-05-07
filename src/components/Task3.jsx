import React, { createElement, useState } from "react";

const headersTable = ["header1", "header2", "header3"]

const Task3 = () => {
    const cards = headersTable.map((className, index) => {
        return React.createElement(
            'div',
            {className: 'card', key: index},
            React.createElement(
                'h2',{className: className},
                `To jest nagłówek ${className}`
            )
        )
    })
    return React.createElement(React.Fragment, null, cards);
};

export default Task3;