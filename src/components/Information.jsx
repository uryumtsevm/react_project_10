import React, { Component } from "react";
import { connect } from "react-redux";
import { RESTART_GAME } from "../reducer";

class Information extends Component {
	render() {
		const { currentPlayer, isGameEnded, isDraw, winner, handleReset } =
			this.props;

		let status;
		if (isDraw) {
			status = "Ничья";
		} else if (isGameEnded) {
			status = `Победа: ${winner}`;
		} else {
			status = `Ходит: ${currentPlayer}`;
		}

		return (
			<div className="flex flex-col items-center gap-4 mb-6">
				<p className="text-2xl font-semibold text-gray-800">{status}</p>
				<button
					onClick={handleReset}
					className="px-6 py-2 bg-blue-500 text-white font-medium rounded-md hover:bg-blue-600 active:bg-blue-700 transition-colors shadow-sm"
				>
					Начать заново
				</button>
			</div>
		);
	}
}

const mapStateToProps = (state) => ({
	currentPlayer: state.currentPlayer,
	isGameEnded: state.isGameEnded,
	isDraw: state.isDraw,
	winner: state.winner,
});

const mapDispatchToProps = (dispatch) => ({
	handleReset: () => dispatch({ type: RESTART_GAME }),
});

export default connect(mapStateToProps, mapDispatchToProps)(Information);
