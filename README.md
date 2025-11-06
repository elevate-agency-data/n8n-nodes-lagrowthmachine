# n8n-nodes-lagrowthmachine  

This is an n8n community node. It lets you interact with La Growth Machine in your n8n workflows.  

La Growth Machine is a multichannel marketing and sales automation platform that helps businesses generate, engage, and convert leads at scale through personalized outreach on LinkedIn, email, and other channels.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/reference/license/) workflow automation platform.  

[Installation](#installation)  
[Credentials](#credentials)    
[Operations](#operations)   
[Using as a Tool](#using-as-a-tool)  
[Compatibility](#compatibility)  
[Resources](#resources)  

## Installation  

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation.  

Alternatively, you can manually install it:  

```sh  
git clone https://github.com/elevate-agency-data/n8n-nodes-lagrowthmachine.git 
cd n8n-nodes-lagrowthmachine 
npm install  
```  

Then, place the node file in the `~/.n8n/custom-nodes` directory (or follow instructions specific to your n8n installation).   

## Credentials  

To use this node, you need an La Growth Machine API key with access to La Growth Machine.  

## Operations  

This node supports the following operations within La Growth Machine:  

* **Audience**
    - Creates audience from linkedin URL
    - Lists audiences
* **Campaign**
    - Gets campaign
    - Gets campaign leads stats
    - Gets campaign stats
    - Gets campaigns 
* **Identity**
    - Lists identities
* **Inbox**
    - Creates inbox event webhook
    - Deletes inbox webhooks
    - Lists inbox webhooks
    - Sends a linkedin message to a lead
    - Sends an email message to a lead
* **Lead**
    - Creates or updates lead
    - Removes lead from audiences
    - Searches lead
    - Updates lead status
* **Member**
    - Lists members
* **Website Visitor**
    - RB2B native webhook
    - Vector native webhook
    - Warmly native webhook

Retrieve information from the [La Growth Machine API](https://documenter.getpostman.com/view/2071164/TVCmSkH2). 

## Using as a Tool

This node can be used as a tool in n8n AI Agents. To enable community nodes as tools, you need to set the `N8N_COMMUNITY_PACKAGES_ALLOW_TOOL_USAGE` environment variable to `true`.

### Setting the Environment Variable

**If you're using a bash/zsh shell:**
```bash
export N8N_COMMUNITY_PACKAGES_ALLOW_TOOL_USAGE=true
n8n start
```

**If you're using Docker:**
Add to your docker-compose.yml file:
```yaml
environment:
  - N8N_COMMUNITY_PACKAGES_ALLOW_TOOL_USAGE=true
```

**If you're using the desktop app:**
Create a `.env` file in the n8n directory:
```
N8N_COMMUNITY_PACKAGES_ALLOW_TOOL_USAGE=true
```

**If you want to set it permanently on Mac/Linux:**
Add to your `~/.zshrc` or `~/.bash_profile`:
```bash
export N8N_COMMUNITY_PACKAGES_ALLOW_TOOL_USAGE=true
```

## Compatibility  

- Tested with: 1.116.2 (Success)

## Resources  

- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)  
- [La Growth Machine API documentation](https://documenter.getpostman.com/view/2071164/TVCmSkH2)