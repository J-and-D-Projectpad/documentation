# Requirements for the ToolChain Dashboard (TCB)

The dashboard serves the following purposes:

## Creating its own Structures
Since the dashboard can only be used by administrators, it can create its needed structures on docPouch itself, if needed. This includes the following structures:

#### Data Import Template (Type 0 / SubType 1 )
Describes what data can be imported from which structures.

|Field  |Display Name  |Type  |Items  |
|--|--|--|--|
|toolID  |ID of tool importing into  |string  |—  |
|structures  |Structures  |array  |[ID of Data Import String Structure]  |

#### Data Import String (Type 0 / SubType 2 )
Holds the actual import payload. Fields:

|Field  |Display Name  |Type  |Items  |
|--|--|--|--|
|templateName  |Name of Template  |string  |—  |
|incomingStructureId  |ID of incoming structure  |string  |—  |
|importString  |Import String  |string  |—  |

#### Documents Flow Recommendation (Type 0 / Subtype 3)
Describes intended flow path for documents. Format has not been defined yet.  
==TBD==

## Defining Data Import Templates (DIT) and Import Strings

The Data Import Template is a docPouch document with type 0 and subtype 1. It contains the ID of the Tool Configuration Document this template is aimed at in `toolID`.  
The key `structures` contains an array of import options. Each option

- relates to a **incoming structure** defined in the Tool Configuration Document by its ID (`incomingStructureId`)
- has a **name** that identifies the template to the user
- provides an **import string**, referring to keys of the designated structure in brackets, e.g., `[name]`, optionally adding static text.

If there is no Data Import Template available for a tool in the toolchain it is unable to import data.  
There can be multiple Data Import Templates per document structure, extracting different parts.

**Example content of a Data Import Template**

```
{
  "toolID": "ri41BkXyQe7V8t9I",
  "structures": [
    {
      "incomingStructureId": "qkim3NI8h4BQCFrK",
      "importString": "[name]",
      "templateName": "Corporate Values"
    },
    {
      "incomingStructureId": "kJ4ZZvtsSTbpR1VH",
      "importString": "[Name]",
      "templateName": "Value Goals"
    },
    {
      "incomingStructureId": "UiXcfUe3zhpFpLfb",
      "importString": "[name]",
      "templateName": "Normative Core"
    }
  ]
}
```
## Illustrating Documents Flows
Document flows are purely informational and are not enforced by code. They define where documents of a certain structure are expected to flow through the tool chain. Additionally, since documents are expected to documents their source documents, the actual flow of documents can be visualized, as well.
The actually used document structures has not been defined yet (see above)  
==TBD==