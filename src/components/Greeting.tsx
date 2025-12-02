import React from 'react';

interface GreetingProps {
	name: string;
}

const Greeting = ({ name }: GreetingProps) => (
	<div className="greeting">
		<p className="greeting__eyebrow">Personal hello</p>
		<h2 className="greeting__headline">
			Welcome back, <span>{name}</span>
		</h2>
	</div>
);

export default Greeting;