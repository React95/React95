import{j as t}from"./iframe-BPLz64Bs.js";import{T as b,a as g}from"./Tabs-C29Ypeo9.js";import{C as a}from"./Checkbox-DjWt55Sp.js";/* empty css                              */import{D as v}from"./Dropdown-B-T-byea.js";import{F as p}from"./Fieldset-BnP1uAAv.js";import{I as C}from"./Input-CQ3YRzAl.js";const{expect:e}=__STORYBOOK_MODULE_TEST__,k={title:"Tabs, Tab",component:g,tags:["autodocs"],subcomponents:{Tab:b},args:{defaultActiveTab:"Compatibility"},argTypes:{defaultActiveTab:{control:"select",options:["General","Compatibility"]}}},d={render:n=>t.jsxs(g,{width:"350px",...n,children:[t.jsxs(b,{title:"General",children:[t.jsxs(p,{legend:"Logon validation",style:{marginBottom:"1em"},children:[t.jsx(a,{readOnly:!0,checked:!0,children:"Log on to Windows NT domain"}),t.jsx("br",{}),t.jsx("p",{style:{marginLeft:22,marginTop:4},children:"When you log on, your password will be verified in a Windows NT domain."}),t.jsx("p",{style:{marginBottom:4,marginLeft:22},children:"Windows NT domain:"}),t.jsx(C,{style:{width:180,marginLeft:22},"aria-label":"Windows NT domain"})]}),t.jsxs(p,{legend:"Network logon options",children:[t.jsx(a,{children:"Quick logon"}),t.jsx("p",{style:{marginBottom:4,marginLeft:22,marginTop:4},children:"Windows logs you onto the network, but network drives are not reconnected until you use them."}),t.jsx(a,{children:"Logon and restore network connections"}),t.jsx("p",{style:{marginBottom:4,marginLeft:22,marginTop:4},children:"When you log onto the network, Windows verifies that each network drive is ready to use."})]})]}),t.jsxs(b,{title:"Compatibility",children:[t.jsx("p",{style:{marginTop:0,marginBottom:"1.6em"},children:"If you have problems with this program and it worked correctly on an earlier version of Windows, select the compatibility mode that matches that earlier version."}),t.jsxs(p,{legend:"Compatibility mode",style:{marginBottom:"1.6em"},children:[t.jsx(a,{readOnly:!0,checked:!0,children:"Run this program in compatibility mode for:"}),t.jsx(v,{style:{width:200},options:["Windows 95"],"aria-label":"Run this program in compatibility mode for"})]}),t.jsxs(p,{legend:"Display Settings",children:[t.jsx(a,{children:"Run in 256 colors"}),t.jsx(a,{children:"Run in 640 x 480 screen resolution"}),t.jsx(a,{children:"Disable visual themes"})]}),t.jsx("br",{}),t.jsx("br",{}),t.jsx("br",{}),t.jsx("br",{}),t.jsx("br",{}),t.jsx("br",{}),t.jsx("br",{}),t.jsx("br",{}),t.jsxs("p",{children:["Learn more about"," ",t.jsx("a",{href:"https://react95.io",children:"program compatibility."})]})]})]},n.defaultActiveTab),play:async({args:n,canvas:o,userEvent:h})=>{const i={General:"Logon validation",Compatibility:"Compatibility mode"},s=n.defaultActiveTab,l=s==="General"?"Compatibility":"General",r=o.getByRole("tablist").nextElementSibling;await e(r).toHaveTextContent(i[s]),await e(r).not.toHaveTextContent(i[l]),await h.click(o.getByText(l)),await e(r).toHaveTextContent(i[l]),await e(r).not.toHaveTextContent(i[s]);const c=()=>o.getByRole("tab",{selected:!0});await e(c()).toHaveTextContent(l),await e(c()).toHaveAttribute("tabindex","0"),await e(o.getByRole("tabpanel")).toHaveAttribute("aria-labelledby",c().id),c().focus(),await h.keyboard("{ArrowLeft}"),await e(c()).toHaveTextContent(s),await e(r).toHaveTextContent(i[s]),await e(r).not.toHaveTextContent(i[l])},parameters:{design:{type:"figma",url:"https://www.figma.com/design/2cbigNitjcruBDZT12ixIq/React95-Design-Kit?node-id=3%3A16"}}},m={render:()=>t.jsxs(g,{children:[t.jsx(b,{title:"General",disabled:!0,children:"Logon validation"}),t.jsx(b,{title:"Compatibility",children:"Compatibility mode"})]}),play:async({canvas:n})=>{const o=n.getByRole("tablist").nextElementSibling;await e(n.getByRole("tab",{selected:!0})).toHaveTextContent("Compatibility"),await e(o).toHaveTextContent("Compatibility mode"),await e(o).not.toHaveTextContent("Logon validation")}},j=["Simple","DisabledFirstTab"];var x,y,w;d.parameters={...d.parameters,docs:{...(x=d.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: args =>
  // \`defaultActiveTab\` is only read on mount, so a new value remounts Tabs
  <Tabs key={args.defaultActiveTab} width="350px" {...args}>
      <Tab title="General">
        <Fieldset legend="Logon validation" style={{
        marginBottom: '1em'
      }}>
          <Checkbox readOnly checked>
            Log on to Windows NT domain
          </Checkbox>
          <br />
          <p style={{
          marginLeft: 22,
          marginTop: 4
        }}>
            When you log on, your password will be verified in a Windows NT
            domain.
          </p>
          <p style={{
          marginBottom: 4,
          marginLeft: 22
        }}>Windows NT domain:</p>
          <Input style={{
          width: 180,
          marginLeft: 22
        }} aria-label="Windows NT domain" />
        </Fieldset>

        <Fieldset legend="Network logon options">
          <Checkbox>Quick logon</Checkbox>
          <p style={{
          marginBottom: 4,
          marginLeft: 22,
          marginTop: 4
        }}>
            Windows logs you onto the network, but network drives are not
            reconnected until you use them.
          </p>
          <Checkbox>Logon and restore network connections</Checkbox>
          <p style={{
          marginBottom: 4,
          marginLeft: 22,
          marginTop: 4
        }}>
            When you log onto the network, Windows verifies that each network
            drive is ready to use.
          </p>
        </Fieldset>
      </Tab>
      <Tab title="Compatibility">
        <p style={{
        marginTop: 0,
        marginBottom: '1.6em'
      }}>
          If you have problems with this program and it worked correctly on an
          earlier version of Windows, select the compatibility mode that matches
          that earlier version.
        </p>

        <Fieldset legend="Compatibility mode" style={{
        marginBottom: '1.6em'
      }}>
          <Checkbox readOnly checked>
            Run this program in compatibility mode for:
          </Checkbox>
          <Dropdown style={{
          width: 200
        }} options={['Windows 95']} aria-label="Run this program in compatibility mode for" />
        </Fieldset>

        <Fieldset legend="Display Settings">
          <Checkbox>Run in 256 colors</Checkbox>
          <Checkbox>Run in 640 x 480 screen resolution</Checkbox>
          <Checkbox>Disable visual themes</Checkbox>
        </Fieldset>

        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <p>
          Learn more about{' '}
          <a href="https://react95.io">program compatibility.</a>
        </p>
      </Tab>
    </Tabs>,
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    // a fieldset only one of the tabs has, to tell which content is shown
    const contentOf = {
      General: 'Logon validation',
      Compatibility: 'Compatibility mode'
    };
    const first = args.defaultActiveTab as keyof typeof contentOf;
    const other = first === 'General' ? 'Compatibility' : 'General';
    // the tabs are a tablist, and the active tab's content comes right after it
    const content = canvas.getByRole('tablist').nextElementSibling;

    // the tab from \`defaultActiveTab\` starts active, showing only its content
    await expect(content).toHaveTextContent(contentOf[first]);
    await expect(content).not.toHaveTextContent(contentOf[other]);
    await userEvent.click(canvas.getByText(other));

    // clicking another tab shows its content instead
    await expect(content).toHaveTextContent(contentOf[other]);
    await expect(content).not.toHaveTextContent(contentOf[first]);

    // the tablist follows the WAI-ARIA tabs pattern
    const selectedTab = () => canvas.getByRole('tab', {
      selected: true
    });
    await expect(selectedTab()).toHaveTextContent(other);
    await expect(selectedTab()).toHaveAttribute('tabindex', '0');
    await expect(canvas.getByRole('tabpanel')).toHaveAttribute('aria-labelledby', selectedTab().id);

    // keyboard: focusing the selected tab and pressing ArrowLeft moves to
    // (and selects) the previous tab, switching the shown content
    selectedTab().focus();
    await userEvent.keyboard('{ArrowLeft}');
    await expect(selectedTab()).toHaveTextContent(first);
    await expect(content).toHaveTextContent(contentOf[first]);
    await expect(content).not.toHaveTextContent(contentOf[other]);
  },
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/2cbigNitjcruBDZT12ixIq/React95-Design-Kit?node-id=3%3A16'
    }
  }
}`,...(w=(y=d.parameters)==null?void 0:y.docs)==null?void 0:w.source}}};var u,T,f;m.parameters={...m.parameters,docs:{...(u=m.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: () => <Tabs>
      <Tab title="General" disabled>
        Logon validation
      </Tab>
      <Tab title="Compatibility">Compatibility mode</Tab>
    </Tabs>,
  play: async ({
    canvas
  }) => {
    const content = canvas.getByRole('tablist').nextElementSibling;
    await expect(canvas.getByRole('tab', {
      selected: true
    })).toHaveTextContent('Compatibility');
    await expect(content).toHaveTextContent('Compatibility mode');
    await expect(content).not.toHaveTextContent('Logon validation');
  }
}`,...(f=(T=m.parameters)==null?void 0:T.docs)==null?void 0:f.source}}};const S=Object.freeze(Object.defineProperty({__proto__:null,DisabledFirstTab:m,Simple:d,__namedExportsOrder:j,default:k},Symbol.toStringTag,{value:"Module"}));export{S as T};
