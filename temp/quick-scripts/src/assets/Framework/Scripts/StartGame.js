"use strict";
cc._RF.push(module, 'd21cdcOFCVMG565duKHxBWs', 'StartGame');
// Framework/Scripts/StartGame.ts

"use strict";
// import globalVariables from "../../Games/WhatWillHappenNext/Scripts/globalVariables";
// import TVInputManager from "../../Games/WhatWillHappenNext/Scripts/TVInputManager";
// interface AdditionalData {
//     GameID: string;
//     totalLevel: string;
//     TitleImageName: string;
//     introBgName: string;
//     bgmMusicName: string;
//     EndImageName: string;
//     mainBgName: string;
//     JockeyName: string;
//     optionLayout: string;
//     templateType: string;
// }
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
// interface QuestionData {
//     questionText: string;
//     questionImageName: string;
//     questionAudioName: string;
//     shouldPlayQuestionAudio: boolean;
//     commonOptionImageName: string;
//     endImage: cc.SpriteFrame = null;
//     isOptionText: boolean;
//     isOptionBG: boolean;
//     numberOfOptions: number;
//     options: string[]; // This will either contain text options or image names based on isOptionText flag
//     correctAudios: string[];
//     correctAnswerNum: string;
// }
// interface MyJSONData {
//     additionalData: AdditionalData;
//     questionData: QuestionData[];
// }
// const { ccclass, property } = cc._decorator;
// @ccclass
// export default class startGame extends cc.Component {
//     @property(cc.AudioClip)
//     BGM_audio: cc.AudioClip = null;
//     @property(Number)
//     volume: number = 0.1;
//     @property(cc.String)
//     NextSceneName: string = "1";
//     @property(cc.Boolean)
//     isAgeParameterNeeded = true;
//     @property(Number)
//     LevelAgeParameters: number[] = [3, 5, 7];
//     isMusicOn: boolean = true;
//     levelType: string = "1";
//     currentLevel: string = "1";
//     hasAccess: boolean = false;
//     hasMobile: boolean = false;
//     mobileNumber: string = null;
//     @property(Boolean)
//     isPremiumGame: boolean = false;
//     @property(cc.Node)
//     loading: cc.Node = null;
//     @property(cc.AudioClip)
//     play_audio: cc.AudioClip = null;
//     @property(Boolean)
//     isMobileNumberPriority: boolean = false;
//     @property(Number)
//     premiumLevel: number = 3;
//     // mobNumAvailable: boolean = false;
//     mainBg: cc.SpriteFrame = null;
//     @property(cc.Node)
//     jockey: cc.Node = null;
//     JockeyNode: cc.Node = null;
//     firstClick: number = 1;
//     clickEvent: boolean = false;
//     @property(Number)
//     totalLevels: number = 7;
//     @property(cc.AudioClip)
//     playBtn_audio: cc.AudioClip = null;
//     // currentHealth: number = 10;
//     timer: number = 0;
//     private static instance: startGame = null;
//     private isLoaded: boolean = false;
//     activateHint: boolean = false;
//     isDemoGame: boolean = false;
//     introBG: cc.SpriteFrame = null;
//     private gameID: string = "";
//     // private totalLevels: string = "";
//     private titleImageName: string = "";
//     jockeyName: string = "";
//     templateType: string = "";
//     optionLayout: string = "horizontal";
//     questions: QuestionData[] = [];
//     static get Instance() {
//         return startGame.instance
//     }
//     // LIFE-CYCLE CALLBACKS:
//     onLoad() {
//         cc.game.addPersistRootNode(this.node);
//         startGame.instance = this;
//         console.log("loading--100");
//         console.log("loaderComplete--true");
//         console.log("showedScreen--Title");
//         this.node.children.forEach(element => {
//             if (element.name == "jockey") {
//                 this.JockeyNode = element;
//             }
//         });
//         // const storedJSONData = cc.sys.localStorage.getItem('gameData');
//         // if (storedJSONData) {
//         //     const jsonData = JSON.parse(storedJSONData);
//         // }
//     }
//     logData() {
//         console.log("Game ID:", this.gameID);
//         console.log("Total Levels:", this.totalLevels);
//         console.log("BGM audio name:", this.BGM_audio.name);
//         console.log("Title Image Name:", this.titleImageName);
//         console.log("Jockey Name:", this.jockeyName);
//         // Log question data
//         this.questions.forEach((question, index) => {
//             console.log(`Question ${index + 1}:`);
//             console.log("Question Image Name:", question.questionImageName);
//             console.log("Question Audio Name:", question.questionAudioName);
//             // console.log("Option 1 Image Name:", question.option1ImageName);
//             // console.log("Option 2 Image Name:", question.option2ImageName);
//             console.log("Correct Answer Number:", question.correctAnswerNum);
//         });
//     }
//     removeExtension(imageName: string): string {
//         // Remove .png extension
//         return imageName.replace(/\.png$/g, '');
//     }
//     removeAudioExtension(audioName: string): string {
//         // Remove .png extension
//         return audioName.replace(/\.mp3$/g, '');
//     }
//     updateJSONdata() {
//         if (this.isDemoGame) {
//             const urlParams = new URLSearchParams(window.location.search);
//             // Get the 'json' parameter value from the URL
//             const encodedJson = urlParams.get('json');
//             // Decode the URL-encoded JSON data
//             const decodedJsonString = decodeURIComponent(encodedJson);
//             // Parse the JSON string into a JavaScript object
//             const jsonData = JSON.parse(decodedJsonString);
//             // Assign additional data to variables
//             this.gameID = jsonData.additionalData.GameID;
//             let levelCount = jsonData.additionalData.totalLevel;
//             this.totalLevels = parseInt(levelCount);
//             this.titleImageName = jsonData.additionalData.TitleImageName;
//             this.jockeyName = jsonData.additionalData.JockeyName;
//             this.optionLayout = jsonData.additionalData.optionLayout;
//             this.templateType = jsonData.additionalData.templateType;
//             //console.log("optionLayout @@@@@@@@@@@@@@@@ = ", this.optionLayout);
//             // Assign question data to the variable
//             this.questions = jsonData.questionData;
//             console.log("BGM music name = ", jsonData.additionalData.bgmMusicName);
//             cc.loader.load(this.titleImageName, (err, texture) => {
//                 if (err) {
//                     console.error("Failed to load image:", err);
//                     return;
//                 }
//                 const spriteFrame = new cc.SpriteFrame(texture);
//                 cc.find("Canvas").getChildByName("bg").getChildByName("Title").getComponent(cc.Sprite).spriteFrame = spriteFrame;
//             });
//             cc.loader.load(jsonData.additionalData.bgmMusicName, (err, audioClip) => {
//                 if (err) {
//                     console.error("Failed to load audio clip:", err);
//                     return;
//                 }
//                 this.BGM_audio = audioClip;
//                 let id = cc.audioEngine.playMusic(this.BGM_audio, true);
//                 cc.audioEngine.setVolume(id, this.volume);
//             });
//             cc.loader.load(jsonData.additionalData.introBgName, (err, texture) => {
//                 if (err) {
//                     console.error("Failed to load image:", err);
//                     return;
//                 }
//                 const spriteFrame = new cc.SpriteFrame(texture);
//                 cc.find("Canvas").getChildByName("bg").getComponent(cc.Sprite).spriteFrame = spriteFrame;
//                 this.introBG = spriteFrame;
//             });
//             cc.loader.load(jsonData.additionalData.mainBgName, (err, texture) => {
//                 if (err) {
//                     console.error("Failed to load image:", err);
//                     return;
//                 }
//                 const spriteFrame = new cc.SpriteFrame(texture);
//                 this.mainBg = spriteFrame;
//             });
//             if (this.templateType != "SimpleTap") {
//                 this.questions.forEach(question => {
//                     question.questionImageName = question.questionImageName
//                     // question.option1ImageName = question.option1ImageName
//                     // question.option2ImageName = question.option2ImageName
//                 });
//             }
//             // Now you can use these variables within this script
//             // this.logData();
//         }
//         else {
//             cc.loader.loadRes('game_data', cc.JsonAsset, (err, jsonAsset) => {
//                 if (err) {
//                     cc.error(err.message || err);
//                     return;
//                 }
//                 const jsonData: MyJSONData = jsonAsset.json as MyJSONData;
//                 // Assign additional data to variables
//                 this.gameID = jsonData.additionalData.GameID;
//                 let levelCount = jsonData.additionalData.totalLevel;
//                 this.totalLevels = parseInt(levelCount);
//                 this.titleImageName = jsonData.additionalData.TitleImageName;
//                 this.jockeyName = jsonData.additionalData.JockeyName;
//                 this.optionLayout = jsonData.additionalData.optionLayout;
//                 this.templateType = jsonData.additionalData.templateType;
//                 // Assign question data to the variable
//                 this.questions = jsonData.questionData;
//                 // this.titleImageName = this.removeExtension(this.titleImageName);
//                 this.loadSpriteFrame(this.removeExtension(jsonData.additionalData.TitleImageName), (spriteFrame) => {
//                     cc.find("Canvas").getChildByName("bg").getChildByName("Title").getComponent(cc.Sprite).spriteFrame = spriteFrame;
//                 });
//                 this.loadSpriteFrame(this.removeExtension(jsonData.additionalData.introBgName), (spriteFrame) => {
//                     cc.find("Canvas").getChildByName("bg").getComponent(cc.Sprite).spriteFrame = spriteFrame;
//                     this.introBG = spriteFrame;
//                 });
//                 this.loadAudioClip(this.removeAudioExtension(jsonData.additionalData.bgmMusicName), (AudioClip) => {
//                     this.BGM_audio = AudioClip;
//                     let id = cc.audioEngine.playMusic(this.BGM_audio, true);
//                     cc.audioEngine.setVolume(id, this.volume);
//                 });
//                 this.loadSpriteFrame(this.removeExtension(jsonData.additionalData.mainBgName), (spriteFrame) => {
//                     this.mainBg = spriteFrame;
//                 });
//                 this.questions.forEach(question => {
//                     if (this.templateType != "SimpleTap") {
//                         question.questionImageName = this.removeExtension(question.questionImageName);
//                     }
//                     question.commonOptionImageName = this.removeExtension(question.commonOptionImageName);
//                     question.options = question.options.map(option => this.removeExtension(option));
//                     // question.option1ImageName = this.removeExtension(question.option1ImageName);
//                     // question.option2ImageName = this.removeExtension(question.option2ImageName);
//                 });
//                 // Now you can use these variables within this script
//                 // this.logData(); // You can call a function to log the data or use it in other functions
//             });
//         }
//     }
//     start() {
//         var url_string = window.location.href;
//         var url = new URL(url_string);
//         var isAudio = url.searchParams.get("soundSetting");
//         var age = url.searchParams.get("age");
//         var access = url.searchParams.get("access");
//         var mobile = url.searchParams.get("mobile");
//         var level = url.searchParams.get("level");
//         var premium = url.searchParams.get("premium");
//         var demo = url.searchParams.get("isdemo");
//         if (demo == "true") {
//             this.isDemoGame = true;
//             console.log("It is a demo game");
//         }
//         this.updateJSONdata();
//         this.NextSceneName = "1";
//         globalVariables.Instance.currentLevel = 1;
//         // if (premium != null) {
//         //     this.premiumLevel = parseInt(premium);
//         // }
//         // if (level != null) {
//         //     this.NextSceneName = level;
//         //     globalVariables.Instance.currentLevel = parseInt(this.NextSceneName);
//         //     if (parseInt(this.NextSceneName) >= 7) {
//         //         this.NextSceneName = "7";
//         //         globalVariables.Instance.currentLevel = 7;
//         //     }
//         // }
//         if (mobile == "1") {
//             this.hasMobile = true;
//         }
//         else {
//             this.hasMobile = false;
//         }
//         if (access == "1") {
//             this.hasAccess = true;
//         }
//         else {
//             this.hasAccess = false;
//         }
//         if (!this.isPremiumGame) {
//             this.hasAccess = true;
//         }
//         let id = cc.audioEngine.playMusic(this.BGM_audio, true);
//         cc.audioEngine.setVolume(id, this.volume);
//         if (isAudio == "false") {
//             this.node.getChildByName("music").children[0].active = true;
//             this.isMusicOn = false;
//             cc.audioEngine.stopMusic();
//         }
//         else {
//             this.node.getChildByName("music").children[0].active = false;
//             this.isMusicOn = true;
//             let id = cc.audioEngine.playMusic(this.BGM_audio, true);
//             cc.audioEngine.setVolume(id, this.volume);
//         }
//         let ageValue: number = parseInt(age);
//         if (this.isAgeParameterNeeded) {
//             if (ageValue <= this.LevelAgeParameters[0]) {
//                 this.levelType = "1";
//             }
//             else if (this.LevelAgeParameters.length > 1) {
//                 if (ageValue > this.LevelAgeParameters[0] && ageValue <= this.LevelAgeParameters[1]) {
//                     this.levelType = "2";
//                 }
//                 else if (this.LevelAgeParameters.length > 2) {
//                     if (ageValue > this.LevelAgeParameters[1] && ageValue <= this.LevelAgeParameters[2]) {
//                         this.levelType = "3";
//                     }
//                     else if (this.LevelAgeParameters.length > 3) {
//                         if (ageValue > this.LevelAgeParameters[2] && ageValue <= this.LevelAgeParameters[3]) {
//                             this.levelType = "4";
//                         }
//                         else if (this.LevelAgeParameters.length > 4) {
//                             if (ageValue > this.LevelAgeParameters[3] && ageValue <= this.LevelAgeParameters[4]) {
//                                 this.levelType = "5";
//                             }
//                         }
//                     }
//                 }
//             }
//         }
//         cc.director.preloadScene("1");
//         this.scheduleOnce(() => {
//             console.log("jockey name = ", this.jockeyName);
//             let bgNode = cc.find("Canvas")?.getChildByName("bg");
//             if (this.jockeyName == "Podar") {
//                 let node = bgNode?.getChildByName("podar");
//                 if (node) node.active = true;
//             }
//             else if (this.jockeyName == "tlc") {
//                 let node = bgNode?.getChildByName("tlc");
//                 if (node) node.active = true;
//             }
//             else if (this.jockeyName == "supercub") {
//                 let node = bgNode?.getChildByName("supercub");
//                 if (node) node.active = true;
//             }
//             else if (this.jockeyName == "stallion") {
//                 let node = bgNode?.getChildByName("stallion");
//                 if (node) node.active = true;
//             }
//             else if (this.jockeyName == "bag" || this.jockeyName == "cryon" || this.jockeyName == "Crayon") {
//                 let node = bgNode?.getChildByName("jaipuria");
//                 if (node) node.active = true;
//             }
//             if (this.jockeyName != "bag" && this.jockeyName != "cryon" && this.jockeyName != "Crayon") {
//                 this.scheduleOnce(() => {
//                     cc.director.loadScene("1");
//                 }, 2);
//             }
//         }, 1);
//         // this.OnTimer();
//     }
//     OnStartGame(_event: cc.Event) {
//         cc.audioEngine.playEffect(this.play_audio, false);
//         this.loading.active = true;
//         _event.target.active = false;
//         _event.target.getComponent(cc.Button).interactable = false;
//         cc.director.loadScene(this.NextSceneName);
//     }
//     OnMusic(event: cc.Event) {
//         if (event.target.children[0].activeInHierarchy) {
//             this.isMusicOn = true;
//             event.target.children[0].active = false;
//             let id = cc.audioEngine.playMusic(this.BGM_audio, true);
//             cc.audioEngine.setVolume(id, this.volume);
//             console.log("soundSetting--true");
//         }
//         else {
//             this.isMusicOn = false;
//             event.target.children[0].active = true;
//             cc.audioEngine.stopMusic();
//             console.log("soundSetting--false");
//         }
//     }
//     OnPlayBtn(_event: cc.Event) {
//         _event.target.getComponent(cc.Button).interactable = false;
//         cc.audioEngine.playEffect(this.playBtn_audio, false);
//         cc.director.loadScene("1");
//         _event.target.active = false;
//         _event.target.parent.getChildByName("loading").active = true;
//     }
//     OnBack() {
//         console.log("gameExit--true");
//     }
//     // OnTimer() {
//     //     let delay = 1;
//     //     for (let i = 0; i < 9999; i++) {
//     //         this.scheduleOnce(() => {
//     //             if (cc.director.getScene().name != "gameEnd") {
//     //                 this.timer++;
//     //             }
//     //         }, delay);
//     //         delay += 1;
//     //     }
//     // }
//     loadSpriteFrame(imageName: string, callback: (spriteFrame: cc.SpriteFrame) => void) {
//         cc.loader.loadRes("images/" + imageName, cc.SpriteFrame, (err, spriteFrame) => {
//             if (err) {
//                 cc.error(err.message || err);
//                 return;
//             }
//             callback(spriteFrame);
//         });
//     }
//     loadAudioClip(audioName: string, callback: (spriteFrame: cc.AudioClip) => void) {
//         cc.loader.loadRes("audios/" + audioName, cc.AudioClip, (err, spriteFrame) => {
//             if (err) {
//                 cc.error(err.message || err);
//                 return;
//             }
//             callback(spriteFrame);
//         });
//     }
//     // blobToDataURL(blobUrl, callback) {
//     //     var xhr = new XMLHttpRequest();
//     //     xhr.onload = function () {
//     //         var reader = new FileReader();
//     //         reader.onloadend = function () {
//     //             callback(reader.result);
//     //         };
//     //         reader.readAsDataURL(xhr.response);
//     //     };
//     //     xhr.open('GET', blobUrl);
//     //     xhr.responseType = 'blob';
//     //     xhr.send();
//     // }
//     // update (dt) {}
// }
// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html
var globalVariables_1 = require("../../Games/WhatWillHappenNext/Scripts/globalVariables");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var startGame = /** @class */ (function (_super) {
    __extends(startGame, _super);
    function startGame() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.BGM_audio = null;
        _this.volume = 0.1;
        _this.NextSceneName = "1";
        _this.isAgeParameterNeeded = true;
        _this.LevelAgeParameters = [3, 5, 7];
        _this.isMusicOn = true;
        _this.levelType = "1";
        _this.currentLevel = "1";
        _this.hasAccess = false;
        _this.hasMobile = false;
        _this.mobileNumber = null;
        _this.isPremiumGame = false;
        _this.loading = null;
        _this.play_audio = null;
        _this.isMobileNumberPriority = false;
        _this.premiumLevel = 3;
        // mobNumAvailable: boolean = false;
        _this.mainBg = null;
        _this.endImage = null;
        _this.jockey = null;
        _this.JockeyNode = null;
        _this.firstClick = 1;
        _this.clickEvent = false;
        _this.totalLevels = 7;
        _this.playBtn_audio = null;
        // currentHealth: number = 10;
        _this.timer = 0;
        _this.isLoaded = false;
        _this.activateHint = false;
        _this.isDemoGame = false;
        _this.introBG = null;
        _this.gameID = "";
        // private totalLevels: string = "";
        _this.titleImageName = "";
        _this.jockeyName = "";
        _this.templateType = "";
        _this.optionLayout = "horizontal";
        _this.questions = [];
        return _this;
    }
    startGame_1 = startGame;
    Object.defineProperty(startGame, "Instance", {
        get: function () {
            return startGame_1.instance;
        },
        enumerable: false,
        configurable: true
    });
    // LIFE-CYCLE CALLBACKS:
    startGame.prototype.onLoad = function () {
        var _this = this;
        cc.game.addPersistRootNode(this.node);
        startGame_1.instance = this;
        console.log("loading--100");
        console.log("loaderComplete--true");
        console.log("showedScreen--Title");
        this.node.children.forEach(function (element) {
            if (element.name == "jockey") {
                _this.JockeyNode = element;
            }
        });
        // const storedJSONData = cc.sys.localStorage.getItem('gameData');
        // if (storedJSONData) {
        //     const jsonData = JSON.parse(storedJSONData);
        // }
    };
    startGame.prototype.logData = function () {
        console.log("Game ID:", this.gameID);
        console.log("Total Levels:", this.totalLevels);
        console.log("BGM audio name:", this.BGM_audio.name);
        console.log("Title Image Name:", this.titleImageName);
        console.log("Jockey Name:", this.jockeyName);
        // Log question data
        this.questions.forEach(function (question, index) {
            console.log("Question " + (index + 1) + ":");
            console.log("Question Image Name:", question.questionImageName);
            console.log("Question Audio Name:", question.questionAudioName);
            // console.log("Option 1 Image Name:", question.option1ImageName);
            // console.log("Option 2 Image Name:", question.option2ImageName);
            console.log("Correct Answer Number:", question.correctAnswerNum);
        });
    };
    startGame.prototype.removeExtension = function (imageName) {
        // Remove .png extension
        return imageName.replace(/\.png$/g, '');
    };
    startGame.prototype.removeAudioExtension = function (audioName) {
        // Remove .png extension
        return audioName.replace(/\.mp3$/g, '');
    };
    startGame.prototype.updateJSONdata = function () {
        var _this = this;
        if (this.isDemoGame) {
            var urlParams = new URLSearchParams(window.location.search);
            // Get the 'json' parameter value from the URL
            var encodedJson = urlParams.get('json');
            // Decode the URL-encoded JSON data
            var decodedJsonString = decodeURIComponent(encodedJson);
            // Parse the JSON string into a JavaScript object
            var jsonData = JSON.parse(decodedJsonString);
            // Assign additional data to variables
            this.gameID = jsonData.additionalData.GameID;
            var levelCount = jsonData.additionalData.totalLevel;
            this.totalLevels = parseInt(levelCount);
            this.titleImageName = jsonData.additionalData.TitleImageName;
            this.jockeyName = jsonData.additionalData.JockeyName;
            this.optionLayout = jsonData.additionalData.optionLayout;
            this.templateType = jsonData.additionalData.templateType;
            //console.log("optionLayout @@@@@@@@@@@@@@@@ = ", this.optionLayout);
            // Assign question data to the variable
            this.questions = jsonData.questionData;
            console.log("BGM music name = ", jsonData.additionalData.bgmMusicName);
            cc.loader.load(this.titleImageName, function (err, texture) {
                if (err) {
                    console.error("Failed to load image:", err);
                    return;
                }
                var spriteFrame = new cc.SpriteFrame(texture);
                cc.find("Canvas").getChildByName("bg").getChildByName("Title").getComponent(cc.Sprite).spriteFrame = spriteFrame;
            });
            cc.loader.load(jsonData.additionalData.bgmMusicName, function (err, audioClip) {
                if (err) {
                    console.error("Failed to load audio clip:", err);
                    return;
                }
                _this.BGM_audio = audioClip;
                var id = cc.audioEngine.playMusic(_this.BGM_audio, true);
                cc.audioEngine.setVolume(id, _this.volume);
            });
            cc.loader.load(jsonData.additionalData.introBgName, function (err, texture) {
                if (err) {
                    console.error("Failed to load image:", err);
                    return;
                }
                var spriteFrame = new cc.SpriteFrame(texture);
                cc.find("Canvas").getChildByName("bg").getComponent(cc.Sprite).spriteFrame = spriteFrame;
                _this.introBG = spriteFrame;
            });
            cc.loader.load(jsonData.additionalData.mainBgName, function (err, texture) {
                if (err) {
                    console.error("Failed to load image:", err);
                    return;
                }
                var spriteFrame = new cc.SpriteFrame(texture);
                _this.mainBg = spriteFrame;
            });
            if (jsonData.additionalData.EndImageName) {
                cc.loader.load(jsonData.additionalData.EndImageName, function (err, texture) {
                    if (err) {
                        console.error("Failed to load image:", err);
                        return;
                    }
                    var spriteFrame = new cc.SpriteFrame(texture);
                    _this.endImage = spriteFrame;
                });
            }
            if (this.templateType != "SimpleTap") {
                this.questions.forEach(function (question) {
                    question.questionImageName = question.questionImageName;
                    // question.option1ImageName = question.option1ImageName
                    // question.option2ImageName = question.option2ImageName
                });
            }
            // Now you can use these variables within this script
            // this.logData();
        }
        else {
            cc.loader.loadRes('game_data', cc.JsonAsset, function (err, jsonAsset) {
                if (err) {
                    cc.error(err.message || err);
                    return;
                }
                var jsonData = jsonAsset.json;
                // Assign additional data to variables
                _this.gameID = jsonData.additionalData.GameID;
                var levelCount = jsonData.additionalData.totalLevel;
                _this.totalLevels = parseInt(levelCount);
                _this.titleImageName = jsonData.additionalData.TitleImageName;
                _this.jockeyName = jsonData.additionalData.JockeyName;
                _this.optionLayout = jsonData.additionalData.optionLayout;
                _this.templateType = jsonData.additionalData.templateType;
                // Assign question data to the variable
                _this.questions = jsonData.questionData;
                // this.titleImageName = this.removeExtension(this.titleImageName);
                _this.loadSpriteFrame(_this.removeExtension(jsonData.additionalData.TitleImageName), function (spriteFrame) {
                    cc.find("Canvas").getChildByName("bg").getChildByName("Title").getComponent(cc.Sprite).spriteFrame = spriteFrame;
                });
                _this.loadSpriteFrame(_this.removeExtension(jsonData.additionalData.introBgName), function (spriteFrame) {
                    cc.find("Canvas").getChildByName("bg").getComponent(cc.Sprite).spriteFrame = spriteFrame;
                    _this.introBG = spriteFrame;
                });
                _this.loadAudioClip(_this.removeAudioExtension(jsonData.additionalData.bgmMusicName), function (AudioClip) {
                    _this.BGM_audio = AudioClip;
                    var id = cc.audioEngine.playMusic(_this.BGM_audio, true);
                    cc.audioEngine.setVolume(id, _this.volume);
                });
                _this.loadSpriteFrame(_this.removeExtension(jsonData.additionalData.mainBgName), function (spriteFrame) {
                    _this.mainBg = spriteFrame;
                });
                if (jsonData.additionalData.EndImageName) {
                    _this.loadSpriteFrame(_this.removeExtension(jsonData.additionalData.EndImageName), function (spriteFrame) {
                        _this.endImage = spriteFrame;
                    });
                }
                _this.questions.forEach(function (question) {
                    if (_this.templateType != "SimpleTap") {
                        question.questionImageName = _this.removeExtension(question.questionImageName);
                    }
                    question.commonOptionImageName = _this.removeExtension(question.commonOptionImageName);
                    question.options = question.options.map(function (option) { return _this.removeExtension(option); });
                    // question.option1ImageName = this.removeExtension(question.option1ImageName);
                    // question.option2ImageName = this.removeExtension(question.option2ImageName);
                });
                // Now you can use these variables within this script
                // this.logData(); // You can call a function to log the data or use it in other functions
            });
        }
    };
    startGame.prototype.start = function () {
        var _this = this;
        var url_string = window.location.href;
        var url = new URL(url_string);
        var isAudio = url.searchParams.get("soundSetting");
        var age = url.searchParams.get("age");
        var access = url.searchParams.get("access");
        var mobile = url.searchParams.get("mobile");
        var level = url.searchParams.get("level");
        var premium = url.searchParams.get("premium");
        var demo = url.searchParams.get("isdemo");
        if (demo == "true") {
            this.isDemoGame = true;
            console.log("It is a demo game");
        }
        this.updateJSONdata();
        this.NextSceneName = "1";
        globalVariables_1.default.Instance.currentLevel = 1;
        if (mobile == "1") {
            this.hasMobile = true;
        }
        else {
            this.hasMobile = false;
        }
        if (access == "1") {
            this.hasAccess = true;
        }
        else {
            this.hasAccess = false;
        }
        if (!this.isPremiumGame) {
            this.hasAccess = true;
        }
        var id = cc.audioEngine.playMusic(this.BGM_audio, true);
        cc.audioEngine.setVolume(id, this.volume);
        if (isAudio == "false") {
            this.node.getChildByName("music").children[0].active = true;
            this.isMusicOn = false;
            cc.audioEngine.stopMusic();
        }
        else {
            this.node.getChildByName("music").children[0].active = false;
            this.isMusicOn = true;
            var id_1 = cc.audioEngine.playMusic(this.BGM_audio, true);
            cc.audioEngine.setVolume(id_1, this.volume);
        }
        var ageValue = parseInt(age);
        if (this.isAgeParameterNeeded) {
            if (ageValue <= this.LevelAgeParameters[0]) {
                this.levelType = "1";
            }
            else if (this.LevelAgeParameters.length > 1) {
                if (ageValue > this.LevelAgeParameters[0] && ageValue <= this.LevelAgeParameters[1]) {
                    this.levelType = "2";
                }
                else if (this.LevelAgeParameters.length > 2) {
                    if (ageValue > this.LevelAgeParameters[1] && ageValue <= this.LevelAgeParameters[2]) {
                        this.levelType = "3";
                    }
                    else if (this.LevelAgeParameters.length > 3) {
                        if (ageValue > this.LevelAgeParameters[2] && ageValue <= this.LevelAgeParameters[3]) {
                            this.levelType = "4";
                        }
                        else if (this.LevelAgeParameters.length > 4) {
                            if (ageValue > this.LevelAgeParameters[3] && ageValue <= this.LevelAgeParameters[4]) {
                                this.levelType = "5";
                            }
                        }
                    }
                }
            }
        }
        cc.director.preloadScene("1");
        this.scheduleOnce(function () {
            var _a;
            console.log("jockey name = ", _this.jockeyName);
            var bgNode = (_a = cc.find("Canvas")) === null || _a === void 0 ? void 0 : _a.getChildByName("bg");
            if (_this.jockeyName == "Podar") {
                var node = bgNode === null || bgNode === void 0 ? void 0 : bgNode.getChildByName("podar");
                if (node)
                    node.active = true;
            }
            else if (_this.jockeyName == "tlc") {
                var node = bgNode === null || bgNode === void 0 ? void 0 : bgNode.getChildByName("tlc");
                if (node)
                    node.active = true;
            }
            else if (_this.jockeyName == "supercub") {
                var node = bgNode === null || bgNode === void 0 ? void 0 : bgNode.getChildByName("supercub");
                if (node)
                    node.active = true;
            }
            else if (_this.jockeyName == "stallion") {
                var node = bgNode === null || bgNode === void 0 ? void 0 : bgNode.getChildByName("stallion");
                if (node)
                    node.active = true;
            }
            else if (_this.jockeyName == "bag" || _this.jockeyName == "cryon" || _this.jockeyName == "Crayon") {
                var node = bgNode === null || bgNode === void 0 ? void 0 : bgNode.getChildByName("jaipuria");
                if (node)
                    node.active = true;
            }
            if (_this.jockeyName != "bag" && _this.jockeyName != "cryon" && _this.jockeyName != "Crayon") {
                _this.scheduleOnce(function () {
                    cc.director.loadScene("1");
                }, 2);
            }
        }, 1);
        // this.OnTimer();
    };
    startGame.prototype.OnStartGame = function (_event) {
        cc.audioEngine.playEffect(this.play_audio, false);
        this.loading.active = true;
        _event.target.active = false;
        _event.target.getComponent(cc.Button).interactable = false;
        cc.director.loadScene(this.NextSceneName);
    };
    startGame.prototype.OnMusic = function (event) {
        if (event.target.children[0].activeInHierarchy) {
            this.isMusicOn = true;
            event.target.children[0].active = false;
            var id = cc.audioEngine.playMusic(this.BGM_audio, true);
            cc.audioEngine.setVolume(id, this.volume);
            console.log("soundSetting--true");
        }
        else {
            this.isMusicOn = false;
            event.target.children[0].active = true;
            cc.audioEngine.stopMusic();
            console.log("soundSetting--false");
        }
    };
    startGame.prototype.OnPlayBtn = function (_event) {
        _event.target.getComponent(cc.Button).interactable = false;
        cc.audioEngine.playEffect(this.playBtn_audio, false);
        cc.director.loadScene("1");
        _event.target.active = false;
        _event.target.parent.getChildByName("loading").active = true;
    };
    startGame.prototype.OnBack = function () {
        console.log("gameExit--true");
    };
    startGame.prototype.loadSpriteFrame = function (imageName, callback) {
        cc.loader.loadRes("images/" + imageName, cc.SpriteFrame, function (err, spriteFrame) {
            if (err) {
                cc.error(err.message || err);
                return;
            }
            callback(spriteFrame);
        });
    };
    startGame.prototype.loadAudioClip = function (audioName, callback) {
        cc.loader.loadRes("audios/" + audioName, cc.AudioClip, function (err, spriteFrame) {
            if (err) {
                cc.error(err.message || err);
                return;
            }
            callback(spriteFrame);
        });
    };
    var startGame_1;
    startGame.instance = null;
    __decorate([
        property(cc.AudioClip)
    ], startGame.prototype, "BGM_audio", void 0);
    __decorate([
        property(Number)
    ], startGame.prototype, "volume", void 0);
    __decorate([
        property(cc.String)
    ], startGame.prototype, "NextSceneName", void 0);
    __decorate([
        property(cc.Boolean)
    ], startGame.prototype, "isAgeParameterNeeded", void 0);
    __decorate([
        property(Number)
    ], startGame.prototype, "LevelAgeParameters", void 0);
    __decorate([
        property(Boolean)
    ], startGame.prototype, "isPremiumGame", void 0);
    __decorate([
        property(cc.Node)
    ], startGame.prototype, "loading", void 0);
    __decorate([
        property(cc.AudioClip)
    ], startGame.prototype, "play_audio", void 0);
    __decorate([
        property(Boolean)
    ], startGame.prototype, "isMobileNumberPriority", void 0);
    __decorate([
        property(Number)
    ], startGame.prototype, "premiumLevel", void 0);
    __decorate([
        property(cc.Node)
    ], startGame.prototype, "jockey", void 0);
    __decorate([
        property(Number)
    ], startGame.prototype, "totalLevels", void 0);
    __decorate([
        property(cc.AudioClip)
    ], startGame.prototype, "playBtn_audio", void 0);
    startGame = startGame_1 = __decorate([
        ccclass
    ], startGame);
    return startGame;
}(cc.Component));
exports.default = startGame;

cc._RF.pop();