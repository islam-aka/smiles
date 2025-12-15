import React from 'react';
import cls from './FranchiseBtn.module.scss';
import Case from '@/assets/icons/franchise/ico-case.svg?react'
import CaseBeeline from '@/assets/icons/franchise/ico-case-beeline.svg?react'
0
interface props {
	handleGoToAnchor: () => void
	className: string
}
const FranchiseBtn = ({ handleGoToAnchor, className }: props) => {
	return (
		<button onClick={handleGoToAnchor} className={cls[className]}>
			{
				className !== 'anchor_bnt' ?
					<CaseBeeline />
					:
					<Case />
			}
			<span>оставить заявку и получить финмодель</span>
		</button>
	);
};

export default FranchiseBtn;