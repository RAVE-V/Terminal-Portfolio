import React, { useEffect, useState } from 'react';

const CustomCursor: React.FC = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isPointer, setIsPointer] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setPosition({ x: e.clientX, y: e.clientY });

            const target = e.target as HTMLElement;
            setIsPointer(window.getComputedStyle(target).cursor === 'pointer');
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: isPointer ? '40px' : '20px',
                height: isPointer ? '40px' : '20px',
                backgroundColor: '#fff',
                borderRadius: '50%',
                transform: `translate(${position.x - (isPointer ? 20 : 10)}px, ${position.y - (isPointer ? 20 : 10)}px)`,
                pointerEvents: 'none',
                mixBlendMode: 'difference',
                zIndex: 9999,
                transition: 'width 0.2s, height 0.2s, transform 0.1s ease-out',
            }}
        />
    );
};

export default CustomCursor;
