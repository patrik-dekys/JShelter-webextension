/** \file
 * \brief Wrappers for arrays from the ECMA standard library breaks some Firefox built-in calls
 *
 *  \author Copyright (C) 2022 Libor Polčák
 *
 *  \license SPDX-License-Identifier: GPL-3.0-or-later
 */
//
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

/** \file
 * \ingroup wrappers
 *
 * This wrapper aims on prevention of microarchitectural attacks like Meltdown and Spectre. This
 * code was originally a part of [ChromeZero](https://github.com/IAIK/ChromeZero).
 *
 * \bug The `subarray()` method always ruturns the full array.
 *
 * The wrappers support the following behaviour:
 *
 * * Offset: The content of the buffer is shifted by a fix offset. This is a faster method but can
 *   be removed.
 * * Random mapping: All items are mapped randomly. This is a slower method but more reliable.
 *
 * \see <https://www.fit.vut.cz/study/thesis/22374/?year=0&sup=Pol%C4%8D%C3%A1k>, especially Sect. 5.1
 */


(function () {

	var wrappers = [
		{
			parent_object: "Crypto.prototype",
			parent_object_property: "getRandomValues",
			wrapped_objects: [
				{
					original_name: "Crypto.prototype.getRandomValues",
					wrapped_name: "originalRandom",
				},
			],
			wrapping_function_args: "array, ...args",
			helping_code: `
				/**
				 * \brief See https://developer.mozilla.org/en-US/docs/Web/API/Crypto/getRandomValues
				 *
				 * one of: Int8Array, Uint8Array, Uint8ClampedArray, Int16Array, Uint16Array, Int32Array,
				 * Uint32Array, BigInt64Array, BigUint64Array (but not Float32Array nor Float64Array).
				 */
				var crypto_getRandomValuesTypes = ['Uint8Array', 'Int8Array', 'Uint8ClampedArray', 'Int16Array', 'Uint16Array', 'Int32Array', 'Uint32Array', 'BigInt64Array', 'BigUint64Array'];

				let origConstr = {};
				for (t of crypto_getRandomValuesTypes) {
					origConstr[window[t]] = WrapHelper.shared[t];
				}
			`,
			wrapping_function_body: `
					//var tmp_array = WrapHelper.forPage(new origUint8array(array.length));
					var tmp_array = new WrapHelper.shared["Uint16Array"](5);
					var array2 = WrapHelper.pageAPI(array);
					console.log("ABCD 1", tmp_array.length);
					console.log("ABCD 2", array);
					console.log("ABCD 3", array.length);
					console.log("ABCD 4", array2);
					console.log("ABCD 5", array2.length);
					/*
					console.log("ABCD 1", array.length); 
					console.log("ABCD", WrapHelper.forPage(array.cwe)); 
					console.log("ABCD", array.constructor in origConstr, array.cwe, origConstr);
					var tmp_array = new origConstr[array.constructor](array.length);
					originalRandom.call(this, tmp_array, ...args);
					console.log(tmp_array);
					for (let i in array) {
						array[i] = tmp_array[i];
					}*/
					return array;
				`,
		},
	]
	add_wrappers(wrappers);
})();
