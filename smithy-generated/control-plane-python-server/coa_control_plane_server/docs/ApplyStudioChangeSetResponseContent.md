# ApplyStudioChangeSetResponseContent

The result of a write to the draft.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**revision** | **float** | The new revision (the current one for a dry run). | 
**dry_run** | **bool** | True when nothing was stored. | 
**warnings** | **List[str]** | Warnings such as duplicate labels, a merge of classes mapped from different tables, or a mapped property whose domain or range moved to a parent class, in English. | 
**warning_messages** | [**List[StudioMessage]**](StudioMessage.md) | The lines of &#x60;warnings&#x60; as codes with their values, in the same order: at most the first 100. The codes: &#x60;MERGE_MAPPED_TABLES&#x60; (&#x60;source&#x60;, &#x60;target&#x60;, &#x60;sourceTables&#x60;, &#x60;targetTables&#x60;: the tables of each class joined by \&quot;, \&quot;), &#x60;DOMAIN_ON_PARENT_TABLE&#x60; (&#x60;property&#x60;, &#x60;tables&#x60;, &#x60;domain&#x60;, &#x60;mappedClass&#x60;) or &#x60;DOMAIN_ON_PARENT_MAP&#x60; (&#x60;property&#x60;, &#x60;map&#x60;, &#x60;domain&#x60;, &#x60;mappedClass&#x60;) for a mapped property whose domain moved to a parent class, &#x60;RANGE_ON_PARENT&#x60; (&#x60;property&#x60;, &#x60;mappedClass&#x60;, &#x60;range&#x60;) for a relationship whose range moved to a parent of the class it joins, &#x60;RANGE_UNCONFIRMED&#x60; (&#x60;property&#x60;, &#x60;range&#x60;) for a range an IRI template cannot confirm, &#x60;DOMAIN_GIVEN_BACK_TABLE&#x60; (&#x60;deleted&#x60;, &#x60;property&#x60;, &#x60;tables&#x60;, &#x60;classes&#x60;) or &#x60;DOMAIN_GIVEN_BACK_MAP&#x60; (&#x60;deleted&#x60;, &#x60;property&#x60;, &#x60;map&#x60;, &#x60;classes&#x60;) and &#x60;RANGE_GIVEN_BACK&#x60; (&#x60;deleted&#x60;, &#x60;property&#x60;, &#x60;classes&#x60;) for a mapped property whose domain or range was a deleted parent and is now the classes its mapping reads, and &#x60;ANOTHER_CLASS_LABELLED&#x60;, &#x60;ANOTHER_RELATIONSHIP_LABELLED&#x60; or &#x60;ANOTHER_ATTRIBUTE_LABELLED&#x60; (&#x60;label&#x60;, &#x60;iri&#x60;) for a duplicate label. Show the line of &#x60;warnings&#x60; for a code you do not know. | [optional] 
**created** | **List[str]** | IRIs the change set minted, in op order. | 
**diff** | **object** | Added, removed and changed IRIs per kind (&#x60;classes&#x60;, &#x60;objectProperties&#x60;, &#x60;datatypeProperties&#x60;). | 
**can_undo** | **bool** | True when a change set is in effect that undo would revert. | 
**can_redo** | **bool** | True when an undone change set can be applied again. | 
**change_set** | [**StudioChangeSet**](StudioChangeSet.md) |  | 

## Example

```python
from coa_control_plane_server.models.apply_studio_change_set_response_content import ApplyStudioChangeSetResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of ApplyStudioChangeSetResponseContent from a JSON string
apply_studio_change_set_response_content_instance = ApplyStudioChangeSetResponseContent.from_json(json)
# print the JSON string representation of the object
print(ApplyStudioChangeSetResponseContent.to_json())

# convert the object into a dict
apply_studio_change_set_response_content_dict = apply_studio_change_set_response_content_instance.to_dict()
# create an instance of ApplyStudioChangeSetResponseContent from a dict
apply_studio_change_set_response_content_from_dict = ApplyStudioChangeSetResponseContent.from_dict(apply_studio_change_set_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


