/*global QUnit*/

sap.ui.define([
	"s4e/test/helloworldproject/controller/helloworldview.controller"
], function (Controller) {
	"use strict";

	QUnit.module("helloworldview Controller");

	QUnit.test("I should test the helloworldview controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
