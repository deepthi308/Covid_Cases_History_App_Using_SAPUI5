sap.ui.define([
    'sap/ui/core/mvc/Controller',
    'sap/ui/model/json/JSONModel',
], (Controller,
    JSONModel,
) => {
    "use strict";

    return Controller.extend("com.mandeepology.zcovid19app.controller.ListView", {
        dataPath: "../model/dataTwo.json",
        onInit: function () {
            let that = this;
            var dataModel = new JSONModel(this.dataPath);
            that.getView().setModel(dataModel, "latestCountModel");
        }
    });
});