import React, { useState } from "react";
import cn from "classnames";
import cls from "./FranchiseSlider.module.scss";

interface props {
	toggled: boolean
	handleChangetoggle: () => void
}

const FranchiseSlider = ({ toggled, handleChangetoggle }: props) => {
	return (
		<button
			className={cn(cls.toggle, { [cls.on]: toggled })}
			onClick={() => handleChangetoggle()}
		>
			<span className={cls.thumb}></span>
		</button>
	);
};

export default FranchiseSlider;
