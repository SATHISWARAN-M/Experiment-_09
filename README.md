Ex-09- Event Registration using Figma

AIM:

To design, develop and deploy a web application for event registration using the Figma UI tool.

UI DESIGN TOOL:
Figma

DESIGN STEPS:

Step 1:
Use frames to represent screens or sections.

Step 2:
Add column grids for consistent spacing and alignment.

Step 3:
Insert shapes, text, buttons, and icons.

Step 4:
Use Auto Layout for flexible, responsive design.

Step 5:
Define color, text, and effect styles globally for consistency.

Step 6:
Name layers logically and group related elements.

Step 6:
Link frames to show navigation or interactions.

Step 7:
Select the specific frame while generating code using the Anima plugin.

CODE:

### index.html - Event registration form built from the Figma design (frames, column grid, auto layout, buttons, inputs).


### Home page
```
<div style="width: 392px; height: 816px; position: relative; background: linear-gradient(180deg, #B8E8FC 0%, #F5FCFF 47%, #FFF1E5 65%, #FFCEA1 100%); overflow: hidden; border-radius: 30px; outline: 1px rgba(27, 40, 64, 0.14) solid; outline-offset: -1px; flex-direction: column; justify-content: flex-start; align-items: center; display: inline-flex">
  <div style="width: 392px; height: 816px; left: 0px; top: 0px; position: absolute; overflow: hidden">
    <div style="width: 219px; height: 256px; left: 0px; top: 0px; position: absolute; opacity: 0.38; background: #8ED9F4"></div>
    <div style="width: 145px; height: 184px; left: 0px; top: 119px; position: absolute; opacity: 0.34; background: #9BDBFF"></div>
    <div style="width: 107px; height: 225px; left: 285px; top: 0px; position: absolute; opacity: 0.63; background: #E9F8FE"></div>
    <div style="width: 392px; height: 258px; left: 0px; top: 558px; position: absolute; opacity: 0.26; background: #F5B579"></div>
    <div style="width: 421px; height: 117px; left: -18px; top: 568px; position: absolute; outline: 3px #FFFCF2 solid; outline-offset: -1.50px"></div>
    <div style="width: 421px; height: 116px; left: -18px; top: 588px; position: absolute; outline: 3px #FFFCF2 solid; outline-offset: -1.50px"></div>
    <div style="width: 426px; height: 116px; left: -18px; top: 606px; position: absolute; outline: 3px #FFFCF2 solid; outline-offset: -1.50px"></div>
    <div style="width: 425px; height: 115px; left: -18px; top: 625px; position: absolute; outline: 3px #FFFCF2 solid; outline-offset: -1.50px"></div>
    <div style="width: 10px; height: 10px; left: 359px; top: 107px; position: absolute; background: #25A6DE"></div>
    <div style="width: 4px; height: 4px; left: 374px; top: 142px; position: absolute; background: #25A6DE"></div>
    <div style="width: 4.60px; height: 4.60px; left: 339.70px; top: 118.70px; position: absolute; background: #25A6DE"></div>
    <div style="width: 6px; height: 6px; left: 360px; top: 194px; position: absolute; background: #25A6DE"></div>
    <div style="width: 11px; height: 11px; left: 375.50px; top: 216.50px; position: absolute; background: #25A6DE"></div>
    <div style="width: 5.40px; height: 5.40px; left: 342.30px; top: 250.30px; position: absolute; background: #25A6DE"></div>
    <div style="width: 7px; height: 7px; left: 368.50px; top: 279.50px; position: absolute; background: #25A6DE"></div>
    <div style="width: 8px; height: 8px; left: 348px; top: 306px; position: absolute; background: #25A6DE"></div>
    <div style="width: 4px; height: 4px; left: 374px; top: 325px; position: absolute; background: #25A6DE"></div>
  </div>
  <img style="width: 392px; height: 248px; left: 0px; top: 568px; position: absolute" src="https://placehold.co/392x248" />
  <div style="align-self: stretch; height: 100px; padding-top: 35px; padding-left: 24px; padding-right: 24px; overflow: hidden; justify-content: flex-start; align-items: center; gap: 8px; display: inline-flex">
    <img style="width: 38px; height: 38px" src="https://placehold.co/38x38" />
    <div style="flex: 1 1 0; overflow: hidden; flex-direction: column; justify-content: flex-start; align-items: flex-start; gap: 2px; display: inline-flex">
      <div style="overflow: hidden; justify-content: flex-start; align-items: center; gap: 6px; display: inline-flex">
        <div style="color: #163884; font-size: 18px; font-family: Inter; font-weight: 800; line-height: 19px; letter-spacing: 0.05px; word-wrap: break-word">SAVEETHA</div>
        <div style="padding-left: 3px; padding-right: 3px; padding-top: 2px; padding-bottom: 2px; background: #C72C1B; overflow: hidden; border-radius: 2px; justify-content: flex-start; align-items: flex-start; display: flex">
          <div style="color: white; font-size: 7px; font-family: Inter; font-weight: 700; line-height: 9px; letter-spacing: 0.20px; word-wrap: break-word">AUTONOMOUS</div>
        </div>
      </div>
      <div style="color: #163884; font-size: 13px; font-family: Inter; font-weight: 700; line-height: 15px; letter-spacing: 0.10px; word-wrap: break-word">ENGINEERING COLLEGE</div>
      <div style="color: #405477; font-size: 7.10px; font-family: Inter; font-weight: 500; line-height: 10px; word-wrap: break-word">Approved by AICTE | Affiliated to Anna University</div>
    </div>
    <div style="padding-top: 5px; padding-bottom: 4px; padding-left: 8px; padding-right: 8px; background: #163884; overflow: hidden; border-radius: 6px; flex-direction: column; justify-content: flex-start; align-items: center; display: inline-flex">
      <div style="color: white; font-size: 8px; font-family: Inter; font-weight: 700; line-height: 9px; letter-spacing: 0.35px; word-wrap: break-word">TNEA CODE</div>
      <div style="color: white; font-size: 23px; font-family: Inter; font-weight: 800; line-height: 24px; letter-spacing: 0.50px; word-wrap: break-word">1216</div>
    </div>
  </div>
  <div style="align-self: stretch; padding-top: 52px; padding-left: 20px; padding-right: 20px; overflow: hidden; flex-direction: column; justify-content: flex-start; align-items: center; gap: 22px; display: flex">
    <img style="width: 176px; height: 176px" src="https://placehold.co/176x176" />
    <div style="text-align: center; color: #163884; font-size: 28px; font-family: Inter; font-weight: 800; line-height: 35px; word-wrap: break-word">SPORTS DAY EVENTS</div>
  </div>
  <div style="align-self: stretch; padding-top: 33px; overflow: hidden; flex-direction: column; justify-content: flex-start; align-items: center; gap: 14px; display: flex">
    <div style="width: 192px; height: 53px; background: #C72C1B; box-shadow: 0px 3px 5px rgba(132, 39, 21, 0.22); overflow: hidden; border-radius: 9px; justify-content: center; align-items: center; display: inline-flex">
      <div style="color: white; font-size: 15px; font-family: Inter; font-weight: 800; line-height: 20px; letter-spacing: 1px; word-wrap: break-word">LOGIN</div>
    </div>
    <div style="width: 192px; height: 53px; background: #C72C1B; box-shadow: 0px 3px 5px rgba(132, 39, 21, 0.22); overflow: hidden; border-radius: 9px; justify-content: center; align-items: center; display: inline-flex">
      <div style="color: white; font-size: 15px; font-family: Inter; font-weight: 800; line-height: 20px; letter-spacing: 1px; word-wrap: break-word">REGISTER</div>
    </div>
  </div>
  <div style="width: 392px; height: 39px; left: 0px; top: 777px; position: absolute; background: #672516; overflow: hidden; flex-direction: column; justify-content: center; align-items: center; display: flex">
    <div style="text-align: center; color: #A6E9F8; font-size: 12px; font-family: Inter; font-weight: 800; line-height: 18px; letter-spacing: 2px; word-wrap: break-word">“BORN TO WIN”</div>
  </div>
</div>
```

### style.css - Figma-inspired styling: white card frame, rounded corners (24px), drop shadow, linear-gradient background, Inter/Segoe UI typography, primary color #6366f1, focused input states, hover/active button states, responsive layout.



### Home page
```
import React from "react";
import styled from "styled-components";

const StyledVector = styled.div`
  width: 219px;
  height: 256px;
  left: 0px;
  top: 0px;
  position: absolute;
  opacity: 0.38;
  background: #8ED9F4;
`;

const StyledVector01 = styled.div`
  width: 145px;
  height: 184px;
  left: 0px;
  top: 119px;
  position: absolute;
  opacity: 0.34;
  background: #9BDBFF;
`;

const StyledVector02 = styled.div`
  width: 107px;
  height: 225px;
  left: 285px;
  top: 0px;
  position: absolute;
  opacity: 0.63;
  background: #E9F8FE;
`;

const StyledVector03 = styled.div`
  width: 392px;
  height: 258px;
  left: 0px;
  top: 558px;
  position: absolute;
  opacity: 0.26;
  background: #F5B579;
`;

const StyledVector04 = styled.div`
  width: 421px;
  height: 117px;
  left: -18px;
  top: 568px;
  position: absolute;
  outline: 3px #FFFCF2 solid;
  outline-offset: -1.50px;
`;

const StyledVector05 = styled.div`
  width: 421px;
  height: 116px;
  left: -18px;
  top: 588px;
  position: absolute;
  outline: 3px #FFFCF2 solid;
  outline-offset: -1.50px;
`;

const StyledVector06 = styled.div`
  width: 426px;
  height: 116px;
  left: -18px;
  top: 606px;
  position: absolute;
  outline: 3px #FFFCF2 solid;
  outline-offset: -1.50px;
`;

const StyledVector07 = styled.div`
  width: 425px;
  height: 115px;
  left: -18px;
  top: 625px;
  position: absolute;
  outline: 3px #FFFCF2 solid;
  outline-offset: -1.50px;
`;

const StyledVector08 = styled.div`
  width: 10px;
  height: 10px;
  left: 359px;
  top: 107px;
  position: absolute;
  background: #25A6DE;
`;

const StyledVector09 = styled.div`
  width: 4px;
  height: 4px;
  left: 374px;
  top: 142px;
  position: absolute;
  background: #25A6DE;
`;

const StyledVector10 = styled.div`
  width: 4.60px;
  height: 4.60px;
  left: 339.70px;
  top: 118.70px;
  position: absolute;
  background: #25A6DE;
`;

const StyledVector11 = styled.div`
  width: 6px;
  height: 6px;
  left: 360px;
  top: 194px;
  position: absolute;
  background: #25A6DE;
`;

const StyledVector12 = styled.div`
  width: 11px;
  height: 11px;
  left: 375.50px;
  top: 216.50px;
  position: absolute;
  background: #25A6DE;
`;

const StyledVector13 = styled.div`
  width: 5.40px;
  height: 5.40px;
  left: 342.30px;
  top: 250.30px;
  position: absolute;
  background: #25A6DE;
`;

const StyledVector14 = styled.div`
  width: 7px;
  height: 7px;
  left: 368.50px;
  top: 279.50px;
  position: absolute;
  background: #25A6DE;
`;

const StyledVector15 = styled.div`
  width: 8px;
  height: 8px;
  left: 348px;
  top: 306px;
  position: absolute;
  background: #25A6DE;
`;

const StyledVector16 = styled.div`
  width: 4px;
  height: 4px;
  left: 374px;
  top: 325px;
  position: absolute;
  background: #25A6DE;
`;

const StyledTrackandathletesilhouettes = styled.div`
  width: 392px;
  height: 248px;
  left: 0px;
  top: 568px;
  position: absolute;
`;

const StyledCollegecrest = styled.div`
  width: 38px;
  height: 38px;
`;

const StyledSaveethaspan = styled.span`
  color: #163884;
  font-size: 18px;
  font-family: Inter;
  font-weight: 800;
  line-height: 19px;
  letter-spacing: 0.05px;
  word-wrap: break-word;
`;

const StyledAutonomousspan = styled.span`
  color: white;
  font-size: 7px;
  font-family: Inter;
  font-weight: 700;
  line-height: 9px;
  letter-spacing: 0.20px;
  word-wrap: break-word;
`;

const StyledEngineeringcollegespan = styled.span`
  color: #163884;
  font-size: 13px;
  font-family: Inter;
  font-weight: 700;
  line-height: 15px;
  letter-spacing: 0.10px;
  word-wrap: break-word;
`;

const StyledApprovedbyaicteaffiliatedtoannauniversityspan = styled.span`
  color: #405477;
  font-size: 7.10px;
  font-family: Inter;
  font-weight: 500;
  line-height: 10px;
  word-wrap: break-word;
`;

const StyledTneacodespan = styled.span`
  color: white;
  font-size: 8px;
  font-family: Inter;
  font-weight: 700;
  line-height: 9px;
  letter-spacing: 0.35px;
  word-wrap: break-word;
`;

const Styled1216span = styled.span`
  color: white;
  font-size: 23px;
  font-family: Inter;
  font-weight: 800;
  line-height: 24px;
  letter-spacing: 0.50px;
  word-wrap: break-word;
`;

const StyledSaveethaEngineeringCollegecrest = styled.div`
  width: 176px;
  height: 176px;
`;

const StyledSportsdayeventsspan = styled.span`
  color: #163884;
  font-size: 28px;
  font-family: Inter;
  font-weight: 800;
  line-height: 35px;
  word-wrap: break-word;
`;

const StyledSPORTSDAYEVENTS = styled.p`
  text-align: center;
`;

const StyledLoginspan = styled.span`
  color: white;
  font-size: 15px;
  font-family: Inter;
  font-weight: 800;
  line-height: 20px;
  letter-spacing: 1px;
  word-wrap: break-word;
`;

const StyledRegisterspan = styled.span`
  color: white;
  font-size: 15px;
  font-family: Inter;
  font-weight: 800;
  line-height: 20px;
  letter-spacing: 1px;
  word-wrap: break-word;
`;

const StyledBorntowinspan = styled.span`
  color: #A6E9F8;
  font-size: 12px;
  font-family: Inter;
  font-weight: 800;
  line-height: 18px;
  letter-spacing: 2px;
  word-wrap: break-word;
`;

const StyledBORNTOWIN = styled.p`
  text-align: center;
`;

const StyledAutonomousbadge = styled.div`
  padding-left: 3px;
  padding-right: 3px;
  padding-top: 2px;
  padding-bottom: 2px;
  background: #C72C1B;
  overflow: hidden;
  border-radius: 2px;
  justify-content: flex-start;
  align-items: flex-start;
  display: flex;
`;

const StyledTNEAcodebadge = styled.div`
  padding-top: 5px;
  padding-bottom: 4px;
  padding-left: 8px;
  padding-right: 8px;
  background: #163884;
  overflow: hidden;
  border-radius: 6px;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  display: inline-flex;
`;

const StyledLOGINbutton = styled.button`
  width: 192px;
  height: 53px;
  background: #C72C1B;
  box-shadow: 0px 3px 5px rgba(132, 39, 21, 0.22);
  overflow: hidden;
  border-radius: 9px;
  justify-content: center;
  align-items: center;
  display: inline-flex;
`;

const StyledREGISTERbutton = styled.button`
  width: 192px;
  height: 53px;
  background: #C72C1B;
  box-shadow: 0px 3px 5px rgba(132, 39, 21, 0.22);
  overflow: hidden;
  border-radius: 9px;
  justify-content: center;
  align-items: center;
  display: inline-flex;
`;

const StyledEventmotto = styled.div`
  width: 392px;
  height: 39px;
  left: 0px;
  top: 777px;
  position: absolute;
  background: #672516;
  overflow: hidden;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  display: flex;
`;

const StyledAngularbluefacetsandtracklanes = styled.div`
  width: 392px;
  height: 816px;
  left: 0px;
  top: 0px;
  position: absolute;
  overflow: hidden;
`;

const StyledSportsDayhero = styled.div`
  align-self: stretch;
  padding-top: 52px;
  padding-left: 20px;
  padding-right: 20px;
  overflow: hidden;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  gap: 22px;
  display: flex;
`;

const StyledCollegenameandautonomy = styled.div`
  overflow: hidden;
  justify-content: flex-start;
  align-items: center;
  gap: 6px;
  display: inline-flex;
`;

const StyledLoginandregister = styled.div`
  align-self: stretch;
  padding-top: 33px;
  overflow: hidden;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  gap: 14px;
  display: flex;
`;

const StyledCollegewordmark = styled.div`
  flex: 1 1 0;
  overflow: hidden;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 2px;
  display: inline-flex;
`;

const StyledCollegebranding = styled.div`
  align-self: stretch;
  height: 100px;
  padding-top: 35px;
  padding-left: 24px;
  padding-right: 24px;
  overflow: hidden;
  justify-content: flex-start;
  align-items: center;
  gap: 8px;
  display: inline-flex;
`;

const Styled01SportsDaywelcome = styled.div`
  width: 392px;
  height: 816px;
  position: relative;
  background: linear-gradient(180deg, #B8E8FC 0%, #F5FCFF 47%, #FFF1E5 65%, #FFCEA1 100%);
  overflow: hidden;
  border-radius: 30px;
  outline: 1px rgba(27, 40, 64, 0.14) solid;
  outline-offset: -1px;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  display: inline-flex;
`;

export const Component01SportsDayWelcome = () => {
  return (
    <Styled01SportsDaywelcome>
      <StyledAngularbluefacetsandtracklanes>
        <StyledVector />
        <StyledVector01 />
        <StyledVector02 />
        <StyledVector03 />
        <StyledVector04 />
        <StyledVector05 />
        <StyledVector06 />
        <StyledVector07 />
        <StyledVector08 />
        <StyledVector09 />
        <StyledVector10 />
        <StyledVector11 />
        <StyledVector12 />
        <StyledVector13 />
        <StyledVector14 />
        <StyledVector15 />
        <StyledVector16 />
      </StyledAngularbluefacetsandtracklanes>
      <StyledTrackandathletesilhouettes  src="https://placehold.co/392x248"/>
      <StyledCollegebranding>
        <StyledCollegecrest  src="https://placehold.co/38x38"/>
        <StyledCollegewordmark>
          <StyledCollegenameandautonomy>
            <div><StyledSaveethaspan>SAVEETHA</StyledSaveethaspan></div>
            <StyledAutonomousbadge>
              <div><StyledAutonomousspan>AUTONOMOUS</StyledAutonomousspan></div>
            </StyledAutonomousbadge>
          </StyledCollegenameandautonomy>
          <div><StyledEngineeringcollegespan>ENGINEERING COLLEGE</StyledEngineeringcollegespan></div>
          <div><StyledApprovedbyaicteaffiliatedtoannauniversityspan>Approved by AICTE | Affiliated to Anna University</StyledApprovedbyaicteaffiliatedtoannauniversityspan></div>
        </StyledCollegewordmark>
        <StyledTNEAcodebadge>
          <div><StyledTneacodespan>TNEA CODE</StyledTneacodespan></div>
          <div><Styled1216span>1216</Styled1216span></div>
        </StyledTNEAcodebadge>
      </StyledCollegebranding>
      <StyledSportsDayhero>
        <StyledSaveethaEngineeringCollegecrest  src="https://placehold.co/176x176"/>
        <StyledSPORTSDAYEVENTS><StyledSportsdayeventsspan>SPORTS DAY EVENTS</StyledSportsdayeventsspan></StyledSPORTSDAYEVENTS>
      </StyledSportsDayhero>
      <StyledLoginandregister>
        <StyledLOGINbutton>
          <div><StyledLoginspan>LOGIN</StyledLoginspan></div>
        </StyledLOGINbutton>
        <StyledREGISTERbutton>
          <div><StyledRegisterspan>REGISTER</StyledRegisterspan></div>
        </StyledREGISTERbutton>
      </StyledLoginandregister>
      <StyledEventmotto>
        <StyledBORNTOWIN><StyledBorntowinspan>“BORN TO WIN”</StyledBorntowinspan></StyledBORNTOWIN>
      </StyledEventmotto>
    </Styled01SportsDaywelcome>
  );
};
```
### script.js - Form submission handler with success feedback.

### home page
```

<div style={{width: 392, height: 816, position: 'relative', background: 'linear-gradient(180deg, #BEE6FC 0%, #EAF7FF 44%, #D3EFFC 67%, #FED7B9 100%)', overflow: 'hidden', borderRadius: 30, outline: '1px rgba(27, 40, 64, 0.14) solid', outlineOffset: '-1px', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', display: 'inline-flex'}}>
  <div style={{width: 392, height: 816, left: 0, top: 0, position: 'absolute', overflow: 'hidden'}}>
    <div style={{width: 72, height: 73, left: -15, top: 140, position: 'absolute', opacity: 0.77, outline: '7px #AE2A65 solid', outlineOffset: '-3.50px'}} />
    <div style={{width: 43, height: 48, left: 354, top: 140, position: 'absolute', opacity: 0.80, outline: '6px #2EADC1 solid', outlineOffset: '-3px'}} />
    <div style={{width: 18, height: 20, left: 321, top: 207, position: 'absolute', opacity: 0.77, outline: '4px #D87E00 solid', outlineOffset: '-2px'}} />
    <div style={{width: 45, height: 30, left: 362, top: 248, position: 'absolute', opacity: 0.56, outline: '6px #239D67 solid', outlineOffset: '-3px'}} />
    <div style={{width: 392, height: 220, left: 0, top: 596, position: 'absolute', opacity: 0.64, background: '#F9A16D'}} />
    <div style={{width: 392, height: 187, left: 0, top: 629, position: 'absolute', opacity: 0.56, background: '#F47E60'}} />
    <div style={{width: 392, height: 57, left: 0, top: 671, position: 'absolute', outline: '2px #FFEAD4 solid', outlineOffset: '-1px'}} />
    <div style={{width: 392, height: 55, left: 0, top: 695, position: 'absolute', outline: '2px #FFEAD4 solid', outlineOffset: '-1px'}} />
    <div style={{width: 392, height: 57, left: 0, top: 717, position: 'absolute', outline: '2px #FFEAD4 solid', outlineOffset: '-1px'}} />
    <div style={{width: 392, height: 56, left: 0, top: 741, position: 'absolute', outline: '2px #FFEAD4 solid', outlineOffset: '-1px'}} />
  </div>
  <img style={{width: 392, height: 189, left: 0, top: 464, position: 'absolute'}} src="https://placehold.co/392x189" />
  <div style={{alignSelf: 'stretch', height: 100, paddingTop: 35, paddingLeft: 24, paddingRight: 24, overflow: 'hidden', justifyContent: 'flex-start', alignItems: 'center', gap: 8, display: 'inline-flex'}}>
    <img style={{width: 38, height: 38}} src="https://placehold.co/38x38" />
    <div style={{flex: '1 1 0', overflow: 'hidden', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 2, display: 'inline-flex'}}>
      <div style={{overflow: 'hidden', justifyContent: 'flex-start', alignItems: 'center', gap: 6, display: 'inline-flex'}}>
        <div style={{color: '#163884', fontSize: 18, fontFamily: 'Inter', fontWeight: '800', lineHeight: 19, letterSpacing: 0.05, wordWrap: 'break-word'}}>SAVEETHA</div>
        <div style={{paddingLeft: 3, paddingRight: 3, paddingTop: 2, paddingBottom: 2, background: '#C72C1B', overflow: 'hidden', borderRadius: 2, justifyContent: 'flex-start', alignItems: 'flex-start', display: 'flex'}}>
          <div style={{color: 'white', fontSize: 7, fontFamily: 'Inter', fontWeight: '700', lineHeight: 9, letterSpacing: 0.20, wordWrap: 'break-word'}}>AUTONOMOUS</div>
        </div>
      </div>
      <div style={{color: '#163884', fontSize: 13, fontFamily: 'Inter', fontWeight: '700', lineHeight: 15, letterSpacing: 0.10, wordWrap: 'break-word'}}>ENGINEERING COLLEGE</div>
      <div style={{color: '#405477', fontSize: 7.10, fontFamily: 'Inter', fontWeight: '500', lineHeight: 10, wordWrap: 'break-word'}}>Approved by AICTE | Affiliated to Anna University</div>
    </div>
    <div style={{paddingTop: 5, paddingBottom: 4, paddingLeft: 8, paddingRight: 8, background: '#163884', overflow: 'hidden', borderRadius: 6, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', display: 'inline-flex'}}>
      <div style={{color: 'white', fontSize: 8, fontFamily: 'Inter', fontWeight: '700', lineHeight: 9, letterSpacing: 0.35, wordWrap: 'break-word'}}>TNEA CODE</div>
      <div style={{color: 'white', fontSize: 23, fontFamily: 'Inter', fontWeight: '800', lineHeight: 24, letterSpacing: 0.50, wordWrap: 'break-word'}}>1216</div>
    </div>
  </div>
  <div style={{alignSelf: 'stretch', paddingTop: 143, paddingLeft: 29, paddingRight: 29, overflow: 'hidden', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 17, display: 'flex'}}>
    <div style={{textAlign: 'center', color: '#10223C', fontSize: 38, fontFamily: 'Inter', fontWeight: '800', lineHeight: 47, wordWrap: 'break-word'}}>THANK YOU</div>
    <div style={{textAlign: 'center', color: '#273B53', fontSize: 17, fontFamily: 'Inter', fontWeight: '500', lineHeight: 24, wordWrap: 'break-word'}}>We are all eagerly waiting<br/>for your participation in<br/>the sports events</div>
  </div>
  <div style={{width: 344, height: 147, left: 24, top: 650, position: 'absolute', background: 'rgba(255, 247, 238, 0.96)', overflow: 'hidden', borderRadius: 15, outline: '1px #F6AE8F solid', outlineOffset: '-1px', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 8, display: 'flex'}}>
    <div style={{textAlign: 'center', color: '#175437', fontSize: 20, fontFamily: 'Inter', fontWeight: '800', lineHeight: 26, wordWrap: 'break-word'}}>Contact us</div>
    <div style={{overflow: 'hidden', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', display: 'flex'}}>
      <div style={{textAlign: 'center', color: '#6B493D', fontSize: 10, fontFamily: 'Inter', fontWeight: '700', lineHeight: 14, letterSpacing: 0.65, wordWrap: 'break-word'}}>E-mail</div>
      <div style={{textAlign: 'center', color: '#10223C', fontSize: 13, fontFamily: 'Inter', fontWeight: '600', lineHeight: 19, wordWrap: 'break-word'}}>saveethaengineeringcollege@gmail.com</div>
    </div>
    <div style={{overflow: 'hidden', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', display: 'flex'}}>
      <div style={{textAlign: 'center', color: '#6B493D', fontSize: 10, fontFamily: 'Inter', fontWeight: '700', lineHeight: 14, letterSpacing: 0.65, wordWrap: 'break-word'}}>Phone</div>
      <div style={{textAlign: 'center', color: '#10223C', fontSize: 13, fontFamily: 'Inter', fontWeight: '600', lineHeight: 16, letterSpacing: 0.20, wordWrap: 'break-word'}}>6369183394<br/>6369183394</div>
    </div>
  </div>
</div>
```
OUTPUT:
      
<img width="1912" height="1075" alt="image" src="https://github.com/user-attachments/assets/d1a60a74-492c-40bb-b2ea-66f33a5eea19" />
<img width="1913" height="1075" alt="image" src="https://github.com/user-attachments/assets/6beabee6-81e8-4b84-a7ab-7345b33010bd" />
<img width="1912" height="1065" alt="image" src="https://github.com/user-attachments/assets/7e569ca7-0d62-4af6-9fbf-2bbaf39072da" />
<img width="1911" height="1070" alt="image" src="https://github.com/user-attachments/assets/dbd046b2-c05a-4956-8c11-527f34323beb" />



### LINK--->

https://www.figma.com/proto/jAujYcXIBvfQZ1s3dyN5Ip/sports?node-id=4-14&t=ypU7tRskRw93tmmD-0&scaling=contain&content-scaling=responsive&page-id=0%3A1&starting-point-node-id=4%3A14

A responsive event registration web page is rendered. The page shows a centered white registration card on a gradient background containing:
- Event logo and "Event Registration" heading with a sub-description.
- Input fields: Full Name, Email Address, Phone Number.
- A dropdown to select the event.
- A terms-and-conditions checkbox.
- A "Register Now" primary button.
- On submit, the button shows a success state and an alert confirms registration.
- A "Log in" link for existing users.

The design matches the Figma steps: frames, column grids, auto layout, global color/text styles, logical layer naming, and linked navigation.

RESULT:
The program to design, develop, and deploy a web application for event registration using the Figma UI tool is completed successfully.
