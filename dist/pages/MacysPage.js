"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MacysPage = void 0;
const testData_json_1 = __importDefault(require("../test_data/testData.json"));
class MacysPage {
    constructor() {
        this.uname = testData_json_1.default.uname;
        this.pw = testData_json_1.default.pw;
        this.url = testData_json_1.default.url;
    }
    printLoginDetails() {
        console.log(`Username: ${this.uname}`);
        console.log(`Password: ${this.pw}`);
        console.log(`URL: ${this.url}`);
    }
    async navigateToHome(page) {
        await page.goto(this.url);
    }
}
exports.MacysPage = MacysPage;
