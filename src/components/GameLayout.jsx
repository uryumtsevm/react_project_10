import React, { Component } from "react";
import Information from "./Information";
import Field from "./Field";

class GameLayout extends Component {
	render() {
		return (
			<div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
				<div className="bg-white p-8 rounded-xl shadow-2xl border border-gray-200">
					<h1 className="text-3xl font-bold text-center mb-8 text-gray-700 uppercase tracking-widest">
						Крестики-Нолики
					</h1>
					<Information />
					<Field />
				</div>
			</div>
		);
	}
}

export default GameLayout;
