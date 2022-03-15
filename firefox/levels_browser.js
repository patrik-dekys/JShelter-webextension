/** \file
 * \brief Modifies the levels.js data structures to accomodate for Firefox-specific configuration
 *
 *  \author Copyright (C) 2022  Libor Polcak
 *
 *  \license SPDX-License-Identifier: GPL-3.0-or-later
 */
//  This program is free software: you can redistribute it and/or modify
//  it under the terms of the GNU General Public License as published by
//  the Free Software Foundation, either version 3 of the License, or
//  (at your option) any later version.
//
//  This program is distributed in the hope that it will be useful,
//  but WITHOUT ANY WARRANTY; without even the implied warranty of
//  MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
//  GNU General Public License for more details.
//
//  You should have received a copy of the GNU General Public License
//  along with this program.  If not, see <https://www.gnu.org/licenses/>.
//

var modify_wrapping_groups = (() => null);
var modify_builtin_levels = (() => null);
try {
	var array = new Proxy(new Uint32Array(1), {});
	window.crypto.getRandomValues(array);
}
catch (e) {
	modify_wrapping_groups = function() {
		wrapping_groups.groups.forEach(function (group) {
			if (group.name === "arrays") {
				group.wrappers.push("Crypto.prototype.getRandomValues");
			}
		});
	}
	var modify_builtin_levels = function() {
		delete level_2.arrays;
		delete level_2.shared_array;
		delete level_3.arrays;
		delete level_3.shared_array;
	}
}
