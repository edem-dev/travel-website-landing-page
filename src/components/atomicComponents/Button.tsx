import React from 'react';

type ButtonType = 'button' | 'submit' | 'reset';

interface ButtonProps {
    type: ButtonType;
    onClick: () => void;
    title: string;
    className?: string;
    disabled?: boolean;
}


const Button:React.FC<ButtonProps> = (
    {
        type,
        onClick,
        title,
        className,
    }
) => {
    return (
        <button type={type} onClick={onClick} className={className}>{title}</button>
    );
};

export default Button;
