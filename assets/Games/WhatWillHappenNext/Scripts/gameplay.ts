import Jockey from "../../../Framework/Jockeys/Scripts/Jockey";
import ProgressBar from "../../../Framework/Prefabs/Progressbar/Scripts/ProgressBar";
import startGame from "../../../Framework/Scripts/StartGame";
import globalVariables from "./globalVariables";
import TVInputManager from "./TVInputManager";

const { ccclass, property } = cc._decorator;

@ccclass
export default class NewClass extends cc.Component {
  @property(cc.SpriteFrame)
  private extraImg: cc.SpriteFrame = null;

  @property(cc.Font)
  private podar_font: cc.Font = null;
  @property(cc.Font)
  private jaipuria_font: cc.Font = null;
  @property(cc.Font)
  private tlc_font: cc.Font = null;
  @property(cc.Font)
  private supercub_font: cc.Font = null;

  @property(cc.AudioClip)
  private popSound: cc.AudioClip[] = [];

  @property(cc.SpriteFrame)
  private nextImgs: cc.SpriteFrame[] = [];

  @property([cc.String])
  private nextTexts: string[] = [];

  @property(cc.AudioClip)
  private questionSound: cc.AudioClip[] = [];

  @property(cc.AudioClip)
  private positiveSound: cc.AudioClip[] = [];

  @property(cc.AudioClip)
  private negativeSound: cc.AudioClip[] = [];

  @property(cc.AudioClip)
  private positiveAudio: cc.AudioClip[] = [];

  @property(cc.AudioClip)
  private negativeAudio: cc.AudioClip[] = [];

  @property(cc.AudioClip)
  private stallionPositive: cc.AudioClip[] = [];

  @property(cc.AudioClip)
  private stallionNegative: cc.AudioClip[] = [];

  @property(cc.AudioClip)
  private bagPositive: cc.AudioClip[] = [];

  @property(cc.AudioClip)
  private bagNegative: cc.AudioClip[] = [];

  @property(cc.AudioClip)
  private cryonPositive: cc.AudioClip[] = [];

  @property(cc.AudioClip)
  private cryonNegative: cc.AudioClip[] = [];

  @property(cc.AudioClip)
  private tlcPositive: cc.AudioClip[] = [];
  @property(cc.AudioClip)
  private tlcNegative: cc.AudioClip[] = [];

  @property(cc.AudioClip)
  private supercubPositive: cc.AudioClip[] = [];
  @property(cc.AudioClip)
  private supercubNegative: cc.AudioClip[] = [];

  @property(cc.AudioClip)
  private tlc_birdFlying: cc.AudioClip = null;

  @property(cc.AudioClip)
  private supercub_Pos1: cc.AudioClip = null;
  @property(cc.AudioClip)
  private supercub_Pos2: cc.AudioClip = null;
  @property(cc.AudioClip)
  private supercub_Neg1: cc.AudioClip = null;
  @property(cc.AudioClip)
  private supercub_Neg2: cc.AudioClip = null;

  @property(cc.Material)
  defaultMat: cc.Material = null;

  @property(cc.Material)
  greyMat: cc.Material = null;

  private isFirstClick: boolean = false;
  private canTouch: boolean = false;
  canPlay: boolean = false;
  private answerArray: string[] = [];
  private maxLevel: number = 7;
  wrongAnswerCount: number = 0;
  star1Log: boolean = false;
  star2Log: boolean = false;
  star3Log: boolean = false;
  currentJcokey: cc.Node = null;

  correctAudio: cc.AudioClip = null;
  reiterationAudio: cc.AudioClip = null;

  private optionsNode: cc.Node = null;

  private questionBoxPosY: number = 0;

  // Brown board centre/size as a fraction of the visible screen
  // (0,0 = bottom-left, 1,1 = top-right).
  private readonly BOARD_X: number = 0.852; // + moves right
  private readonly BOARD_Y: number = 0.457; // + moves up
  private readonly BOARD_WIDTH: number = 0.23;
  private readonly BOARD_HEIGHT: number = 0.62;
  // How much of the box the option image may fill
  private readonly IMG_FILL_WIDTH: number = 0.62;
  private readonly IMG_FILL_HEIGHT: number = 0.6;

  private boardCenter: cc.Vec2 = cc.v2(0, 0);

  // LIFE-CYCLE CALLBACKS:

  onLoad() {
    if (startGame.Instance.jockeyName == "Podar") {
      this.node
        .getChildByName("template")
        .getChildByName("text")
        .getComponent(cc.Label).font = this.podar_font;
      this.node
        .getChildByName("questionPanel")
        .getChildByName("text")
        .getComponent(cc.Label).font = this.podar_font;
    } else if (startGame.Instance.jockeyName == "tlc") {
      this.node
        .getChildByName("template")
        .getChildByName("text")
        .getComponent(cc.Label).font = this.tlc_font;
      this.node
        .getChildByName("questionPanel")
        .getChildByName("text")
        .getComponent(cc.Label).font = this.tlc_font;
    } else if (startGame.Instance.jockeyName == "supercub") {
      this.node
        .getChildByName("template")
        .getChildByName("text")
        .getComponent(cc.Label).font = this.supercub_font;
      this.node
        .getChildByName("questionPanel")
        .getChildByName("text")
        .getComponent(cc.Label).font = this.supercub_font;
    } else if (
      startGame.Instance.jockeyName == "bag" ||
      startGame.Instance.jockeyName == "cryon"
    ) {
      this.node
        .getChildByName("template")
        .getChildByName("text")
        .getComponent(cc.Label).font = this.jaipuria_font;
      this.node
        .getChildByName("questionPanel")
        .getChildByName("text")
        .getComponent(cc.Label).font = this.jaipuria_font;
    }
    this.optionsNode = this.node.getChildByName("Option");
    this.GenerateOptions();
    if (TVInputManager.Instance) TVInputManager.Instance.setCanSelect(false);
    this.maxLevel = startGame.Instance.totalLevels;
    if (globalVariables.Instance.currentLevel == this.maxLevel) {
      cc.director.preloadScene("endScreen");
    }
    console.log(`levelStarted--` + globalVariables.Instance.currentLevel);

    this.node.getChildByName("bg").getComponent(cc.Sprite).spriteFrame =
      startGame.Instance.mainBg;

    let q: any =
      startGame.Instance.questions[globalVariables.Instance.currentLevel - 1];

    if (startGame.Instance.isDemoGame) {
      cc.loader.load(q.questionAudioName, (err, audioClip) => {
        if (err) {
          console.error("Failed to load audio clip:", err);
          return;
        }
        this.questionSound[0] = audioClip;
      });
      cc.loader.load(q.correctAudioName, (err, audioClip) => {
        if (err) {
          console.error("Failed to load audio clip:", err);
          return;
        }
        this.correctAudio = audioClip;
      });

      if (q.reiterationAudioName) {
        cc.loader.load(q.reiterationAudioName, (err, audioClip) => {
          if (err) {
            console.error("Failed to load audio clip:", err);
            return;
          }
          this.reiterationAudio = audioClip;
        });
      }

      if (q.commonOptionImageName != "") {
        cc.loader.load(q.commonOptionImageName, (err, texture) => {
          if (err) {
            console.error("Failed to load image:", err);
            return;
          }
          const spriteFrame = new cc.SpriteFrame(texture);
          for (let i = 0; i < q.numberOfOptions; i++) {
            this.node
              .getChildByName("Option")
              .getChildByName((i + 1).toString())
              .getComponent(cc.Sprite).spriteFrame = spriteFrame;
          }
        });
      }

      if (q.questionBoxImageName && q.questionBoxImageName != "") {
        cc.loader.load(q.questionBoxImageName, (err, texture) => {
          if (err) {
            console.error("Failed to load image:", err);
            return;
          }
          this.node
            .getChildByName("QuestionBox")
            .getComponent(cc.Sprite).spriteFrame = new cc.SpriteFrame(texture);
        });
      }

      cc.loader.load(q.questionImageName, (err, texture) => {
        if (err) {
          console.error("Failed to load image:", err);
          return;
        }
        const spriteFrame = new cc.SpriteFrame(texture);
        this.node
          .getChildByName("QuestionBox")
          .getChildByName("ThirdObject")
          .getComponent(cc.Sprite).spriteFrame = spriteFrame;
      });

      for (let i = 0; i < q.numberOfOptions; i++) {
        if (!q.isOptionText) {
          cc.loader.load(q.options[i], (err, texture) => {
            if (err) {
              console.error("Failed to load image:", err);
              return;
            }
            const spriteFrame = new cc.SpriteFrame(texture);
            this.node
              .getChildByName("Option")
              .getChildByName((i + 1).toString())
              .getChildByName("img")
              .getComponent(cc.Sprite).spriteFrame = spriteFrame;
            this.fitOptionImage(
              this.optionsNode.getChildByName((i + 1).toString())
            );
          });
        } else {
          this.node
            .getChildByName("Option")
            .getChildByName((i + 1).toString())
            .getChildByName("text")
            .getComponent(cc.Label).string = q.options[i];
        }
      }
    } else {
      this.loadAudioClip(q.questionAudioName, (AudioClip) => {
        this.questionSound[0] = AudioClip;
      });
      this.loadAudioClip(q.correctAudioName, (AudioClip) => {
        this.correctAudio = AudioClip;
      });

      if (q.reiterationAudioName) {
        this.loadAudioClip(q.reiterationAudioName, (AudioClip) => {
          this.reiterationAudio = AudioClip;
        });
      }

      if (q.commonOptionImageName != "") {
        this.loadSpriteFrame(q.commonOptionImageName, (spriteFrame) => {
          for (let i = 0; i < q.numberOfOptions; i++) {
            this.node
              .getChildByName("Option")
              .getChildByName((i + 1).toString())
              .getComponent(cc.Sprite).spriteFrame = spriteFrame;
          }
        });
      }

      if (q.questionBoxImageName && q.questionBoxImageName != "") {
        this.loadSpriteFrame(q.questionBoxImageName, (spriteFrame) => {
          this.node
            .getChildByName("QuestionBox")
            .getComponent(cc.Sprite).spriteFrame = spriteFrame;
        });
      }

      this.loadSpriteFrame(q.questionImageName, (spriteFrame) => {
        this.node
          .getChildByName("QuestionBox")
          .getChildByName("ThirdObject")
          .getComponent(cc.Sprite).spriteFrame = spriteFrame;
      });

      for (let i = 0; i < q.numberOfOptions; i++) {
        if (!q.isOptionText) {
          this.loadSpriteFrame(q.options[i], (spriteFrame) => {
            this.node
              .getChildByName("Option")
              .getChildByName((i + 1).toString())
              .getChildByName("img")
              .getComponent(cc.Sprite).spriteFrame = spriteFrame;
            this.fitOptionImage(
              this.optionsNode.getChildByName((i + 1).toString())
            );
          });
        } else {
          this.node
            .getChildByName("Option")
            .getChildByName((i + 1).toString())
            .getChildByName("text")
            .getComponent(cc.Label).string = q.options[i];
        }
      }
    }
    this.currentJcokey = startGame.Instance.jockey.getChildByName(
      startGame.Instance.jockeyName
    );
  }

  start() {
    ProgressBar.Instance.ProgressFill(
      globalVariables.Instance.currentLevel - 1
    );
    startGame.Instance.node.getChildByName("progress").opacity = 255;
    // this.setAnswerArray();
    this.answerArray = [
      startGame.Instance.questions[globalVariables.Instance.currentLevel - 1]
        .correctAnswerNum,
    ];
    // this.OptionsLayout();
    this.callThirdObjectIn();

    if (startGame.Instance.jockeyName == "bag") {
      this.positiveAudio = this.bagPositive;
      this.negativeAudio = this.bagNegative;
    } else if (startGame.Instance.jockeyName == "cryon") {
      this.positiveAudio = this.cryonPositive;
      this.negativeAudio = this.cryonNegative;
    } else if (startGame.Instance.jockeyName == "stallion") {
      this.positiveAudio = this.stallionPositive;
      this.negativeAudio = this.stallionNegative;
    } else if (startGame.Instance.jockeyName == "tlc") {
      this.positiveAudio = this.tlcPositive;
      this.negativeAudio = this.tlcNegative;
    } else if (startGame.Instance.jockeyName == "supercub") {
      this.positiveAudio = this.supercubPositive;
      this.negativeAudio = this.supercubNegative;
    }
  }

  private getRandomNumber(min: number, max: number): number {
    let _number: number = Math.random();
    _number = cc.misc.lerp(min, max, _number);
    _number = Math.round(_number);
    return _number;
  }

  GenerateOptions() {
    for (
      let i = 0;
      i <
      startGame.Instance.questions[globalVariables.Instance.currentLevel - 1]
        .numberOfOptions;
      i++
    ) {
      let option = cc.instantiate(this.node.getChildByName("template"));
      option.name = (i + 1).toString();
      option.setParent(this.node.getChildByName("Option"));
      option.setPosition(cc.v2(0, 0));
      option.opacity = 0;
      // Smart TV remote "OK" press
      option.on("tv-select", () => this.handleOptionSelected(option), this);
    }
    this.node.getChildByName("template").destroy();
  }

  callThirdObjectIn() {
    let panel = this.node.getChildByName("questionPanel");
    this.questionBoxPosY = 357;
    panel.setPosition(cc.v2(0, 1500));
    cc.tween(panel)
      .to(1, { x: 0, y: this.questionBoxPosY }, { easing: "sineInOut" })
      .start();
    panel.getChildByName("text").getComponent(cc.Label).string =
      startGame.Instance.questions[
        globalVariables.Instance.currentLevel - 1
      ].questionText;

    let posX = -200;
    if (
      startGame.Instance.jockeyName == "tlc" ||
      startGame.Instance.jockeyName == "supercub"
    ) {
      posX = -300;
    }
    this.scheduleOnce(() => {
      this.scheduleOnce(() => {
        cc.audioEngine.playEffect(this.popSound[0], false);
        cc.tween(this.node.getChildByName("QuestionBox"))
          .to(1, { scale: 1 }, { easing: "sineInOut" })
          .start();
      }, 0.1);
      this.scheduleOnce(() => {
        cc.tween(this.node.getChildByName("QuestionBox"))
          .to(0.5, { x: posX }, { easing: "sineInOut" })
          .start();
        this.callOptionIn();
      }, 1);
    }, 1);
  }

  OnVOButton() {
    cc.audioEngine.stopAllEffects();
    if (this.questionSound[0])
      cc.audioEngine.playEffect(this.questionSound[0], false);
  }

  callOptionIn() {
    let delay: number = 0.5;
    this.layoutOptionsOnBoard();
    for (
      let i = 1;
      i <= this.node.getChildByName("Option").children.length;
      i++
    ) {
      this.node.getChildByName("Option").children[i - 1].scale = 0;
      this.node.getChildByName("Option").children[i - 1].opacity = 255;
      this.scheduleOnce(() => {
        cc.audioEngine.playEffect(this.popSound[0], false);
        cc.tween(
          this.node.getChildByName("Option").getChildByName(i.toString())
        )
          .to(0.5, { scale: 1 }, { easing: "sineInOut" })
          .start();
        if (i == this.node.getChildByName("Option").children.length) {
          this.scheduleOnce(() => {
            this.PlayQuestionAudio();
          }, 0.5);
        }
      }, delay);
      delay += 0.5;
    }
  }

  PlayQuestionAudio() {
    this.disableOptions();
    this.currentJcokey.active = true;
    if (
      startGame.Instance.jockeyName != "tlc" &&
      startGame.Instance.jockeyName != "supercub"
    ) {
      if (
        startGame.Instance.questions[globalVariables.Instance.currentLevel - 1]
          .shouldPlayQuestionAudio
      ) {
        cc.audioEngine.playEffect(this.questionSound[0], false);
      }
      this.enableOptions();
      this.showHand();
    } else if (
      startGame.Instance.jockeyName == "tlc" ||
      startGame.Instance.jockeyName == "supercub"
    ) {
      let intoAnim = "intro";
      this.currentJcokey.setPosition(450, -370);
      if (startGame.Instance.jockeyName == "supercub") {
        intoAnim = "intro_1";
        this.currentJcokey.setPosition(870, -370);
      }
      if (startGame.Instance.jockeyName == "tlc") {
        cc.audioEngine.playEffect(this.tlc_birdFlying, false);
      }
      this.currentJcokey
        .getComponent(sp.Skeleton)
        .setAnimation(0, intoAnim, false);
      this.scheduleOnce(() => {
        if (
          !startGame.Instance.questions[
            globalVariables.Instance.currentLevel - 1
          ].shouldPlayQuestionAudio
        ) {
          this.enableOptions();
          this.showHand();
        } else {
          cc.audioEngine.playEffect(this.questionSound[0], false);
          this.currentJcokey
            .getComponent(sp.Skeleton)
            .setAnimation(0, "intro_loop", true);
          this.scheduleOnce(() => {
            this.currentJcokey
              .getComponent(sp.Skeleton)
              .setAnimation(0, "intro_end", false);
            this.scheduleOnce(() => {
              this.currentJcokey
                .getComponent(sp.Skeleton)
                .setAnimation(0, "idle", true);
              this.enableOptions();
              this.showHand();
            }, this.currentJcokey.getComponent(sp.Skeleton).findAnimation("intro_end").duration);
          }, this.questionSound[0].duration);
        }
      }, this.currentJcokey.getComponent(sp.Skeleton).findAnimation(intoAnim).duration);
    }
  }

  private enableOptions() {
    this.optionsNode.children.forEach((element) => {
      element.getComponent(cc.Button).interactable = true;
    });
    this.canTouch = true;
    this.canPlay = true;
    this.setupTVFocus("Option");
  }

  private disableOptions() {
    this.optionsNode.children.forEach((element) => {
      element.getComponent(cc.Button).interactable = false;
    });
    this.canPlay = false;
    if (TVInputManager.Instance) TVInputManager.Instance.setCanSelect(false);
  }

  private showHand() {
    if (globalVariables.Instance.currentLevel != 1) return;
    let hand = this.node.getChildByName("hand");
    hand.setParent(this.optionsNode.getChildByName(this.answerArray[0]));
    hand.setPosition(50, -50);
    hand.angle = 30;
    hand.setParentWithSamePos(this.node);
    hand.getComponent(cc.Animation).play();
  }

  // Touch / mouse click (Button click event)
  OnButtonClick(_event: cc.Event) {
    this.handleOptionSelected(_event.target);
  }

  private handleOptionSelected(_node: cc.Node) {
    // also blocks a double call if touch and TV select both fire
    if (!this.canTouch || !this.canPlay) {
      return;
    }
    this.disableOptions();
    if (!this.isFirstClick) {
      this.isFirstClick = true;
      console.log("firstClick--" + globalVariables.Instance.currentLevel);
    }
    if (globalVariables.Instance.currentLevel == 1) {
      this.node.getChildByName("hand").active = false;
    }
    if (_node.name == this.answerArray[0]) {
      cc.audioEngine.stopAllEffects();
      cc.audioEngine.playEffect(this.positiveSound[0], false);
      console.log("correctAnswer--" + globalVariables.Instance.currentLevel);
      cc.tween(this.node.getChildByName("questionPanel"))
        .to(1, { y: 1500 }, { easing: "sineInOut" })
        .start();
      this.node
        .getChildByName("questionPanel")
        .getChildByName("sound")
        .getComponent(cc.Button).interactable = false;
      this.destroyOption();
      cc.audioEngine.playEffect(this.popSound[0], false);
      this.scheduleOnce(() => {
        this.callPositiveRection(_node);
      }, 0);
    } else {
      this.wrongAnswerCount++;
      console.log("wrongAnswer--" + globalVariables.Instance.currentLevel);
      this.callNegativeRection(_node);
    }
  }

  callNextLevel() {
    console.log("levelComplete--" + globalVariables.Instance.currentLevel);
    this.callStarsEared();
    if (globalVariables.Instance.currentLevel == this.maxLevel) {
      this.scheduleOnce(() => {
        cc.director.loadScene("endScreen");
      }, 1);
    } else {
      this.scheduleOnce(() => {
        globalVariables.Instance.currentLevel++;
        // cc.director.loadScene(globalVariables.Instance.currentLevel.toString());
        cc.director.loadScene("1");
      }, 1);
    }
  }

  callStarsEared() {
    if (!this.star1Log && globalVariables.Instance.currentLevel == 1) {
      this.star1Log = true;
      console.log("starsEarned--1");
    }
    if (!this.star2Log && globalVariables.Instance.currentLevel == 4) {
      this.star2Log = true;
      console.log("starsEarned--2");
    }
    if (
      !this.star3Log &&
      globalVariables.Instance.currentLevel == this.maxLevel
    ) {
      this.star3Log = true;
      console.log("starsEarned--3");
    }
  }

  setAnswerArray() {
    if (globalVariables.Instance.currentLevel == 1) {
      this.answerArray = ["1"];
    } else if (globalVariables.Instance.currentLevel == 2) {
      this.answerArray = ["2"];
    } else if (globalVariables.Instance.currentLevel == 3) {
      this.answerArray = ["1"];
    } else if (globalVariables.Instance.currentLevel == 4) {
      this.answerArray = ["1"];
    } else if (globalVariables.Instance.currentLevel == 5) {
      this.answerArray = ["2"];
    } else if (globalVariables.Instance.currentLevel == 6) {
      this.answerArray = ["1"];
    } else if (globalVariables.Instance.currentLevel == 7) {
      this.answerArray = ["2"];
    }
  }

  callPositiveRection(_node: cc.Node) {
    cc.tween(_node)
      .to(0.5, { y: this.boardCenter.y, scale: 1 }, { easing: "sineInOut" })
      .start();

    this.scheduleOnce(() => {
      let wait = 0;
      if (this.reiterationAudio) {
        cc.audioEngine.playEffect(this.reiterationAudio, false);
        wait = this.reiterationAudio.duration + 0.3;
      }

      this.scheduleOnce(() => {
        this.node.getChildByName("QuestionBox").active = false;
        this.node.getChildByName("Option").active = false;

        this.setNextScreen();
        this.node.getChildByName("nextScreen").active = true;
        this.node.getChildByName("new_panel").active = false;
        cc.audioEngine.playEffect(this.correctAudio, false);

        this.scheduleOnce(() => {
          this.node.getChildByName("confetti").setPosition(0, 0);
          this.node
            .getChildByName("confetti")
            .getComponent(cc.Animation)
            .play();
          cc.audioEngine.playEffect(this.positiveSound[0], false);

          this.scheduleOnce(() => {
            ProgressBar.Instance.createStarTrails(6, this.node);
            this.scheduleOnce(() => {
              ProgressBar.Instance.ProgressFill(
                globalVariables.Instance.currentLevel
              );
              this.scheduleOnce(() => {
                this.callJockey();
              }, 1);
            }, 1.5);
          }, 0.7);
        }, this.correctAudio.duration);
      }, wait);
    }, 1);
  }

  callJockey() {
    let anim: string[] = [];
    if (startGame.Instance.jockeyName == "Podar") {
      anim = [
        "possitive",
        "possitive2",
        "possitive3",
        "possitive4",
        "possitive5",
        "possitive6",
      ];
    } else if (startGame.Instance.jockeyName == "Puzzle") {
      anim = [
        "positive_1",
        "positive_2",
        "positive_3",
        "positive_4",
        "positive_5",
        "positive_6",
        "positive_7",
        "positive_8",
        "positive_9",
        "positive_10",
      ];
    } else if (startGame.Instance.jockeyName == "tlc") {
      anim = [
        "positive_1",
        "positive_2",
        "positive_3",
        "positive_4",
        "positive_5",
        "positive_6",
      ];
    } else if (startGame.Instance.jockeyName == "supercub") {
      anim = [
        "positive_1",
        "positive_2",
        "positive_3",
        "positive_4",
        "positive_5",
      ];
    } else if (startGame.Instance.jockeyName == "bag") {
      anim = [
        "positive_1",
        "positive_2",
        "positive_3",
        "positive_4",
        "positive_5",
      ];
    } else if (startGame.Instance.jockeyName == "cryon") {
      anim = [
        "positive_1",
        "positive_2",
        "positive_3",
        "positive_4",
        "positive_5",
      ];
    } else if (startGame.Instance.jockeyName == "Singham") {
      anim = ["dance", "thumbs_up"];
    } else if (startGame.Instance.jockeyName == "Mighty_Raju") {
      anim = ["celebration", "well_done"];
    } else if (startGame.Instance.jockeyName == "stallion") {
      anim = ["positive_1", "positive_2", "positive_3", "positive_4"];
    }
    // console.log("anim length = ", anim.length);
    let currentClipNum: number = this.getRandomNumber(0, anim.length - 1);
    // console.log("currentClipNum = ", currentClipNum);
    let pos: number[] = [-1200, 1200];
    let jockeytween: number[] = [-350, 350];
    //console.log("characterAppear--Podar_Jumbo");
    if (
      globalVariables.Instance.currentLevel % 2 == 0 &&
      startGame.Instance.jockeyName == "stallion"
    ) {
      this.currentJcokey.scaleX = -0.65;
    } else if (startGame.Instance.jockeyName == "stallion") {
      this.currentJcokey.scaleX = 0.65;
      this.currentJcokey
        .getComponent(sp.Skeleton)
        .setAnimation(0, anim[currentClipNum], false);
    } else if (
      startGame.Instance.jockeyName != "tlc" &&
      startGame.Instance.jockeyName != "supercub"
    ) {
      if (startGame.Instance.jockeyName != "Podar") {
        this.currentJcokey
          .getComponent(sp.Skeleton)
          .setAnimation(0, "idle", true);
      } else {
        this.currentJcokey
          .getComponent(sp.Skeleton)
          .setAnimation(0, "idel", true);
      }
    }
    if (
      startGame.Instance.jockeyName != "tlc" &&
      startGame.Instance.jockeyName != "supercub"
    ) {
      this.currentJcokey.setPosition(
        pos[globalVariables.Instance.currentLevel % 2],
        -350
      );
      cc.tween(this.currentJcokey)
        .to(
          0.5,
          { x: jockeytween[globalVariables.Instance.currentLevel % 2] },
          { easing: "quartInOut" }
        )
        .start();
      this.scheduleOnce(() => {
        this.currentJcokey
          .getComponent(sp.Skeleton)
          .setAnimation(0, anim[currentClipNum], false);
        cc.audioEngine.playEffect(this.positiveAudio[currentClipNum], false);
        this.scheduleOnce(() => {
          cc.tween(this.currentJcokey)
            .to(
              0.5,
              { x: pos[globalVariables.Instance.currentLevel % 2] },
              { easing: "quartInOut" }
            )
            .start();
          if (startGame.Instance.jockeyName != "stallion") {
            if (startGame.Instance.jockeyName != "Podar") {
              this.currentJcokey
                .getComponent(sp.Skeleton)
                .setAnimation(0, "idle", true);
            } else {
              this.currentJcokey
                .getComponent(sp.Skeleton)
                .setAnimation(0, "idel", true);
            }
          }
          //console.log("characterDisappear--Podar_Jumbo");
          this.callNextLevel();
        }, this.positiveAudio[currentClipNum].duration);
      }, 0.5);
    } else if (startGame.Instance.jockeyName == "tlc") {
      this.currentJcokey
        .getComponent(sp.Skeleton)
        .setAnimation(0, anim[currentClipNum], false);
      cc.audioEngine.playEffect(this.positiveAudio[currentClipNum], false);
      this.scheduleOnce(() => {
        //bird flying out sound
        this.currentJcokey
          .getComponent(sp.Skeleton)
          .setAnimation(0, "intro_out", false);
        cc.audioEngine.playEffect(this.tlc_birdFlying, false);
        this.scheduleOnce(() => {
          this.currentJcokey.active = false;
          this.callNextLevel();
        }, this.currentJcokey.getComponent(sp.Skeleton).findAnimation("intro_out").duration);
      }, this.positiveAudio[currentClipNum].duration);
    } else if (startGame.Instance.jockeyName == "supercub") {
      if (
        anim[currentClipNum] == "positive_1" ||
        anim[currentClipNum] == "positive_2"
      ) {
        this.currentJcokey
          .getComponent(sp.Skeleton)
          .setAnimation(0, anim[currentClipNum] + "_start", false);
        this.scheduleOnce(() => {
          this.currentJcokey
            .getComponent(sp.Skeleton)
            .setAnimation(0, anim[currentClipNum] + "_loop", true);
          cc.audioEngine.playEffect(this.positiveAudio[currentClipNum], false);
          this.scheduleOnce(() => {
            if (anim[currentClipNum] == "positive_1") {
              cc.audioEngine.playEffect(this.supercub_Pos1, false);
            } else if (anim[currentClipNum] == "positive_2") {
              cc.audioEngine.playEffect(this.supercub_Pos2, false);
            }
            this.currentJcokey
              .getComponent(sp.Skeleton)
              .setAnimation(0, anim[currentClipNum] + "_end", false);
            this.scheduleOnce(() => {
              this.currentJcokey
                .getComponent(sp.Skeleton)
                .setAnimation(0, "run", false);
              cc.tween(this.currentJcokey).to(2, { x: -1000 }).start();
              //console.log("characterDisappear--Podar_Jumbo");
              this.callNextLevel();
            }, this.currentJcokey.getComponent(sp.Skeleton).findAnimation(anim[currentClipNum] + "_end").duration);
          }, this.positiveAudio[currentClipNum].duration);
        }, this.currentJcokey.getComponent(sp.Skeleton).findAnimation(anim[currentClipNum] + "_start").duration);
      } else {
        this.currentJcokey
          .getComponent(sp.Skeleton)
          .setAnimation(0, anim[currentClipNum], false);
        cc.audioEngine.playEffect(this.positiveAudio[currentClipNum], false);
        this.scheduleOnce(() => {
          this.currentJcokey
            .getComponent(sp.Skeleton)
            .setAnimation(0, "run", false);
          cc.tween(this.currentJcokey).to(2, { x: -1000 }).start();
          //console.log("characterDisappear--Podar_Jumbo");
          this.callNextLevel();
        }, this.positiveAudio[currentClipNum].duration);
      }
    }
  }

  setNextScreen() {
    let idx = globalVariables.Instance.currentLevel - 1;
    let nextScreen = this.node.getChildByName("nextScreen");

    if (this.nextImgs[idx]) {
      nextScreen.getChildByName("img1").getComponent(cc.Sprite).spriteFrame =
        this.nextImgs[idx];
    }

    if (this.nextTexts[idx] !== undefined) {
      nextScreen
        .getChildByName("img2")
        .getChildByName("text")
        .getComponent(cc.Label).string = this.nextTexts[idx];
    }
  }

  callNegativeRection(_node: cc.Node) {
    _node.children[0].getComponent(cc.Sprite).setMaterial(0, this.greyMat);
    cc.audioEngine.playEffect(this.negativeSound[0], false);
    if (this.wrongAnswerCount >= 6) {
      this.wrongAnswerCount = 1;
    }
    this.scheduleOnce(() => {
      let anim: string[] = [];
      if (startGame.Instance.jockeyName == "Podar") {
        anim = [
          "negetive",
          "negetive2",
          "negetive3",
          "negetive4",
          "negetive5",
          "negetive6",
        ];
      } else if (startGame.Instance.jockeyName == "Puzzle") {
        anim = [
          "negative_1",
          "negative_2",
          "negative_3",
          "negative_4",
          "negative_5",
          "negative_6",
          "negative_7",
        ];
      } else if (startGame.Instance.jockeyName == "tlc") {
        anim = ["negative_1", "negative_2", "negative_3"];
      } else if (startGame.Instance.jockeyName == "supercub") {
        anim = ["negative_1", "negative_2", "negative_3", "negative_4"];
      } else if (startGame.Instance.jockeyName == "bag") {
        anim = ["negative_1", "negative_2", "negative_3"];
      } else if (startGame.Instance.jockeyName == "cryon") {
        anim = ["negative_1", "negative_2", "negative_3", "negative_4"];
      } else if (startGame.Instance.jockeyName == "Singham") {
        anim = ["no"];
      } else if (startGame.Instance.jockeyName == "Mighty_Raju") {
        anim = ["try_again"];
      } else if (startGame.Instance.jockeyName == "stallion") {
        anim = ["negative_1", "negative_2"];
      }

      let currentClipNum: number = this.getRandomNumber(0, anim.length - 1);
      //console.log("characterAppear--Podar_Jumbo");
      if (startGame.Instance.jockeyName == "stallion") {
        this.currentJcokey.scaleX = 0.65;
        this.currentJcokey
          .getComponent(sp.Skeleton)
          .setAnimation(0, anim[currentClipNum], false);
      } else if (
        startGame.Instance.jockeyName != "tlc" &&
        startGame.Instance.jockeyName != "supercub"
      ) {
        if (startGame.Instance.jockeyName != "Podar") {
          this.currentJcokey
            .getComponent(sp.Skeleton)
            .setAnimation(0, "idle", true);
        } else {
          this.currentJcokey
            .getComponent(sp.Skeleton)
            .setAnimation(0, "idel", true);
        }
      }
      if (
        startGame.Instance.jockeyName != "tlc" &&
        startGame.Instance.jockeyName != "supercub"
      ) {
        this.currentJcokey.setPosition(1200, -350);
        cc.tween(this.currentJcokey)
          .to(0.5, { x: 350 }, { easing: "quartInOut" })
          .start();
        this.scheduleOnce(() => {
          this.currentJcokey
            .getComponent(sp.Skeleton)
            .setAnimation(0, anim[currentClipNum], false);
          cc.audioEngine.playEffect(this.negativeAudio[currentClipNum], false);
          this.scheduleOnce(() => {
            cc.tween(this.currentJcokey)
              .to(0.5, { x: 1200 }, { easing: "quartInOut" })
              .start();
            if (startGame.Instance.jockeyName != "stallion") {
              if (startGame.Instance.jockeyName != "Podar") {
                this.currentJcokey
                  .getComponent(sp.Skeleton)
                  .setAnimation(0, "idle", true);
              } else {
                this.currentJcokey
                  .getComponent(sp.Skeleton)
                  .setAnimation(0, "idel", true);
              }
            }
            //console.log("characterDisappear--Podar_Jumbo");
            this.enableOptions();
          }, this.negativeAudio[currentClipNum].duration);
        }, 0.5);
      } else if (startGame.Instance.jockeyName == "tlc") {
        this.currentJcokey
          .getComponent(sp.Skeleton)
          .setAnimation(0, anim[currentClipNum], false);
        cc.audioEngine.playEffect(this.negativeAudio[currentClipNum], false);
        this.scheduleOnce(() => {
          this.currentJcokey
            .getComponent(sp.Skeleton)
            .setAnimation(0, "idle", true);
          this.enableOptions();
        }, this.negativeAudio[currentClipNum].duration);
      } else if (startGame.Instance.jockeyName == "supercub") {
        if (
          anim[currentClipNum] == "negative_1" ||
          anim[currentClipNum] == "negative_2"
        ) {
          this.currentJcokey
            .getComponent(sp.Skeleton)
            .setAnimation(0, anim[currentClipNum] + "_start", false);
          this.scheduleOnce(() => {
            this.currentJcokey
              .getComponent(sp.Skeleton)
              .setAnimation(0, anim[currentClipNum] + "_loop", true);
            cc.audioEngine.playEffect(
              this.negativeAudio[currentClipNum],
              false
            );
            this.scheduleOnce(() => {
              if (anim[currentClipNum] == "negative_1") {
                cc.audioEngine.playEffect(this.supercub_Neg1, false);
              } else if (anim[currentClipNum] == "negative_2") {
                cc.audioEngine.playEffect(this.supercub_Neg2, false);
              }
              this.currentJcokey
                .getComponent(sp.Skeleton)
                .setAnimation(0, anim[currentClipNum] + "_end", false);
              this.enableOptions();
              this.scheduleOnce(() => {
                this.currentJcokey
                  .getComponent(sp.Skeleton)
                  .setAnimation(0, "idle", true);
              }, this.currentJcokey.getComponent(sp.Skeleton).findAnimation(anim[currentClipNum] + "_end").duration);
            }, this.negativeAudio[currentClipNum].duration);
          }, this.currentJcokey.getComponent(sp.Skeleton).findAnimation(anim[currentClipNum] + "_start").duration);
        } else {
          this.currentJcokey
            .getComponent(sp.Skeleton)
            .setAnimation(0, anim[currentClipNum], false);
          cc.audioEngine.playEffect(this.negativeAudio[currentClipNum], false);
          this.scheduleOnce(() => {
            this.currentJcokey
              .getComponent(sp.Skeleton)
              .setAnimation(0, "idle", true);
            this.enableOptions();
          }, this.negativeAudio[currentClipNum].duration);
        }
      }
    }, 0.7);

    cc.tween(_node)
      .to(0.2, { x: _node.x - 10 }, { easing: "sineInOut" })
      .to(0.2, { x: _node.x + 10 }, { easing: "sineInOut" })
      .to(0.2, { x: _node.x - 10 }, { easing: "sineInOut" })
      .to(0.2, { x: _node.x + 10 }, { easing: "sineInOut" })
      .to(0.2, { x: _node.x }, { easing: "sineInOut" })
      .call(() => {
        _node.children[0]
          .getComponent(cc.Sprite)
          .setMaterial(0, this.defaultMat);
      })
      .start();
  }

  destroyOption() {
    for (
      let i = 0;
      i < this.node.getChildByName("Option").children.length;
      i++
    ) {
      if (
        this.node.getChildByName("Option").children[i].name !=
        this.answerArray[0]
      ) {
        this.node.getChildByName("Option").children[i].destroy();
      }
    }
  }

  loadSpriteFrame(
    imageName: string,
    callback: (spriteFrame: cc.SpriteFrame) => void
  ) {
    cc.loader.loadRes(
      "images/" + imageName,
      cc.SpriteFrame,
      (err, spriteFrame) => {
        if (err) {
          cc.error(err.message || err);
          return;
        }
        callback(spriteFrame);
      }
    );
  }
  loadAudioClip(
    audioName: string,
    callback: (spriteFrame: cc.AudioClip) => void
  ) {
    cc.loader.loadRes(
      "audios/" + audioName,
      cc.AudioClip,
      (err, spriteFrame) => {
        if (err) {
          cc.error(err.message || err);
          return;
        }
        callback(spriteFrame);
      }
    );
  }

  // Stacks the option boxes in the middle of the brown board
  private layoutOptionsOnBoard() {
    const screen = cc.winSize;
    const options = this.optionsNode.children;
    const count = options.length;
    if (!count) return;

    // stop any Layout / Widget on "Option" from moving the boxes again
    const layout = this.optionsNode.getComponent(cc.Layout);
    if (layout) layout.enabled = false;
    const widget = this.optionsNode.getComponent(cc.Widget);
    if (widget) widget.enabled = false;

    const worldCenter = cc.v2(
      screen.width * this.BOARD_X,
      screen.height * this.BOARD_Y
    );
    this.boardCenter = this.optionsNode.convertToNodeSpaceAR(worldCenter);

    const boardWidth = screen.width * this.BOARD_WIDTH;
    const boardHeight = screen.height * this.BOARD_HEIGHT;
    const gap = boardHeight * 0.07;
    const boxWidth = options[0].width;
    const boxHeight = options[0].height;
    // only shrink boxes, never enlarge them
    const ratio = Math.min(
      1,
      (boardWidth * 0.85) / boxWidth,
      (boardHeight - gap * (count - 1)) / (boxHeight * count)
    );
    const width = boxWidth * ratio;
    const height = boxHeight * ratio;

    options.forEach((option, i) => {
      const sprite = option.getComponent(cc.Sprite);
      if (sprite) sprite.sizeMode = cc.Sprite.SizeMode.CUSTOM;
      option.setContentSize(width, height);
      option.setPosition(
        this.boardCenter.x,
        this.boardCenter.y + ((count - 1) / 2 - i) * (height + gap)
      );
      const text = option.getChildByName("text");
      if (text) text.scale = ratio;
      this.fitOptionImage(option);
    });
  }

  // Keeps the picture inside its box without stretching it
  private fitOptionImage(option: cc.Node) {
    const img = option && option.getChildByName("img");
    if (!img) return;
    const sprite = img.getComponent(cc.Sprite);
    if (!sprite || !sprite.spriteFrame) return;

    // trim + TRIMMED must go together, otherwise the picture gets squeezed
    sprite.trim = true;
    sprite.sizeMode = cc.Sprite.SizeMode.TRIMMED;
    img.setPosition(0, 0);
    img.scale = Math.min(
      (option.width * this.IMG_FILL_WIDTH) / img.width,
      (option.height * this.IMG_FILL_HEIGHT) / img.height
    );
  }


  private setupTVFocus(activeContainerName: string) {
    if (!TVInputManager.Instance) return;

    let backBtn = startGame.Instance.node.getChildByName("back");
    let musicBtn = startGame.Instance.node.getChildByName("music");
    let soundBtn = this.node.getChildByName("questionPanel").getChildByName("sound");
    backBtn.scale = 1;
    musicBtn.scale = 1;

    let optionButtons = this.node.getChildByName(activeContainerName).children.filter(node => {
      let btn = node.getComponent(cc.Button);
      return node.active && node.opacity > 0 && (!btn || btn.interactable !== false);
    });

    let nodes = [...optionButtons, backBtn, soundBtn, musicBtn].filter(n => !!n);

    // level 1: focus starts on the correct answer, same as the hand hint
    let defaultIndex = -1;
    if (globalVariables.Instance.currentLevel == 1) {
      defaultIndex = optionButtons
        .map((n) => n.name)
        .indexOf(String(this.answerArray[0]));
    }

    TVInputManager.Instance.init(nodes, defaultIndex);
    TVInputManager.Instance.setCanSelect(this.canPlay);
  }
}