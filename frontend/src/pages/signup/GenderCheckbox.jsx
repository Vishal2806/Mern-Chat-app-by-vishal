const GenderCheckbox = ({ onCheckboxChange, selectedGender }) => {
	return (
		<div>
			<p className='mb-2 text-sm font-medium text-slate-700'>Gender</p>
			<div className='grid grid-cols-2 gap-3'>
				<label
					className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-sm transition ${
						selectedGender === "male"
							? "border-indigo-300 bg-indigo-50 text-indigo-700"
							: "border-slate-200 text-slate-600 hover:bg-slate-50"
					}`}
				>
					<span>Male</span>
					<input
						type='radio'
						name='gender'
						className='radio radio-sm checked:bg-indigo-600'
						checked={selectedGender === "male"}
						onChange={() => onCheckboxChange("male")}
					/>
				</label>
				<label
					className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-sm transition ${
						selectedGender === "female"
							? "border-indigo-300 bg-indigo-50 text-indigo-700"
							: "border-slate-200 text-slate-600 hover:bg-slate-50"
					}`}
				>
					<span>Female</span>
					<input
						type='radio'
						name='gender'
						className='radio radio-sm checked:bg-indigo-600'
						checked={selectedGender === "female"}
						onChange={() => onCheckboxChange("female")}
					/>
				</label>
			</div>
		</div>
	);
};
export default GenderCheckbox;

// STARTER CODE FOR THIS FILE
// const GenderCheckbox = () => {
// 	return (
// 		<div className='flex'>
// 			<div className='form-control'>
// 				<label className={`label gap-2 cursor-pointer`}>
// 					<span className='label-text'>Male</span>
// 					<input type='checkbox' className='checkbox border-slate-900' />
// 				</label>
// 			</div>
// 			<div className='form-control'>
// 				<label className={`label gap-2 cursor-pointer`}>
// 					<span className='label-text'>Female</span>
// 					<input type='checkbox' className='checkbox border-slate-900' />
// 				</label>
// 			</div>
// 		</div>
// 	);
// };
// export default GenderCheckbox;
