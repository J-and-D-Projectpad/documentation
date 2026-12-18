# Toolchain Setup Process

## Toolchain Dashboard (TCB)
This step requires:
1. a configured and running docPouch instance
2. a correctly configured Toolchain Dashboard (TCB) with an administrator logged in

### First-run setup
When an administrator opens the Dashboard for the first time, a setup step performs two things:

1. **OIDC client registration** — the Dashboard registers itself with the docPouch identity provider using a
   registration token issued by the docPouch administrator, and persists the resulting client configuration locally.
2. **Seeding the reserved structures** — the four reserved structures (0/0 Tool Definition, 0/1 Data Import Template,
   0/2 Data Import String, 0/3 Documents Flow Recommendation) are created if they do not exist yet. Positions already
   occupied are reported and left untouched.

Tools themselves are not seeded; they are registered via the manifest flow described below. Registration creates the
tool's data structures during role review and persists the Tool Definition Document.

### The Tool Pool
The tool pool is a list of all tools partaking in a toolchain. 
Each document contains the definitions needed to run the tool in its toolchain.

An admin uses the Toolchain Dashboard (TCB) to add a tool to the tool pool. 
They are asked to enter the URL of the tool, so the Dashboard can download the tool manifest. 

Upon successful manifest import, the admin is presented with the choice to either create the structures needed by the tool or map them to already existing structures.   

Only after this mapping has been completed, the Tool Definition Document (TDD) can be saved. 
Without the TDD, the tool has no access to the server data.
It should therefore warn users if the TDD is missing and advise them to contact an administrator. See [Tool Runtime Data Access](Tool-Runtime-Data-Access.md) for details.

## Define incoming/outgoing structures and tool icon
For each tool, incoming and outgoing structures can be selected in the TDD via the `incomingDataStructureIDs` and `outgoingDataStructureIDs` fields.
These are arrays of structure IDs that reference the docPouch structures this tool consumes as input and produces as output respectively.
These structures must first be created manually or imported from a tool manifest.
They are used when creating Data Import Templates (DIT) in the Dashboard to define the data flow among the tools in a toolchain.

A small icon can be added to the Tool Definition Document as a Base64 string (max 40KB, 256px).


## Data Import Templates

### Data Import Template (DIT)
The Data Import Template (DIT) defines how a tool may import data from other tools' documents. A tool may only import data according to a DIT — without one, no import is possible. A DIT contains an array of templates for each incoming structure defined in the Tool Definition Document of a tool.

#### Import String
The import string is a combination of static text and references to structure keys in brackets, e.g.: `[name] (2026/2)`  
This example import string imports the string in the key `name` and adds the static text ` (2026/2)` to it.

```json
{ 
    "toolID": "ri41BkXyQe7V8t9I",
    "structures": [
        { 
            "incomingStructureId": "qkim3NI8h4BQCFrK",
            "templateName": "Corporate Values",
            "importString": "[name]" 
        },
        { 
            "incomingStructureId": "kJ4ZZvtsSTbpR1VH",       
            "templateName": "Value Goals",
            "importString": "[Name]" 
        },
        {
            "incomingStructureId": "UiXcfUe3zhpFpLfb",
            "templateName": "Normative Core",
            "importString": "[name]"
        }
    ]
}
```