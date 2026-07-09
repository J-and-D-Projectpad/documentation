# Toolchain Setup Process

## Toolchain Tool Manager (TTM)
This step requires:
1. a configured and running docPouch instance
1. a correctly configured Toolchain ToolManager (TTM) with an administrator logged in

### The Tool Pool
The tool pool is a list of all tools partaking in a toolchain. 
Each document contains the definitions needed to run the tool in its toolchain.

An admin uses the Toolchain ToolManager (TTM) to add a tool to the tool pool. 
They are asked to enter the URL of the tool, so TTM can download the tool manifest. 

Upon successful manifest import, the admin is presented with the choice to either create the structures needed by the tool or map them to already existing structures.   

Only after this mapping has been completed, the Tool Definition Document (TDD) can be saved. 
Without the TDD, the tool has no access to the server data.
It should therefore warn users if the TDD is missing and advise them to contact an administrator.

## Define incoming/outgoing structures and tool icon
For each tool, incoming and outgoing structures can be selected in the TDD via the incomingDataStructureIDs and outgoingDataStructureIDs fields.
These are arrays of structure IDs that reference the docPouch structures this tool consumes as input and produces as output respectively.
These structures previously have to be created manually or imported from a tool manifest.
They are used when creating Data Import Templates (DIT) in the Dashboard to define the data flow among the tools in a toolchain.

A small icon can be added to the Tool Definition Document as a Base64 string (max 40KB, 256px).


## Dashboard

### Data Import Template (DIT)
The Data Import Template (DIT) is used, when a tool is not reading an entire document but merely parts of it, e.g. a SWOT tool importing labels from PESTLE reports. a DIT contains an array of templates for each incoming structure defined in the Tool Definiton Document of a tool.

#### Import String
The import string is a combination of static text and references to structure keys in brackets, e.g.: `[name] (2026/2)`  
This example import string imports the string in the key `name` and adds the static text ` (2026/2)` to it.

```
{ 
    toolID: [TOOL TO USE THIS TEMPLATE]:string,
    structures: [
        { 
            "incomingStructureId": [ID of incoming structure]:string,
            "templateName": [NAME OF DIT]:string,
            "importString": [IMPORTSTRING]:string, 
        },
        { 
            "incomingStructureId": [ID of incoming structure]:string,        
            "templateName": [NAME OF DIT]:string,
            "importString": [IMPORTSTRING]:string, 
        },
        ...
    ]
    
}
```
    
