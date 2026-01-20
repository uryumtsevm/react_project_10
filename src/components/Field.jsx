import React, { Component } from "react";
import { connect } from "react-redux";
import { SET_FIELD } from "../reducer";

class Field extends Component {
	render() {
		const { field, isGameEnded, onCellClick } = this.props;

		return (
			<div className="grid grid-cols-3 gap-2 w-72 h-72 mx-auto bg-gray-200 p-2 rounded-lg">
				{field.map((cell, index) => (
					<div
						key={index}
						className={`flex items-center justify-center text-3xl font-bold bg-white border border-gray-300 cursor-pointer hover:bg-gray-50 transition-colors h-20 w-20
                            ${isGameEnded ? "cursor-not-allowed" : "cursor-pointer"}
                        `}
						onClick={() => !isGameEnded && onCellClick(index)}
					>
						{cell}
					</div>
				))}
			</div>
		);
	}
}

const mapStateToProps = (state) => ({
	field: state.field,
	isGameEnded: state.isGameEnded,
});

const mapDispatchToProps = (dispatch) => ({
	onCellClick: (index) => dispatch({ type: SET_FIELD, payload: index }),
});

export default connect(mapStateToProps, mapDispatchToProps)(Field);
