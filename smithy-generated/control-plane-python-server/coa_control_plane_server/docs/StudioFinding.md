# StudioFinding

One finding of the instant checks.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**code** | **str** | &#x60;DANGLING_DOMAIN&#x60;, &#x60;DANGLING_RANGE&#x60;, &#x60;SUBCLASS_CYCLE&#x60;, &#x60;MISSING_LABEL&#x60;, &#x60;DUPLICATE_LABEL&#x60;, &#x60;ISOLATED_CLASS&#x60; or &#x60;DATATYPE_RANGE_NOT_DATATYPE&#x60;. | 
**severity** | [**StudioFindingSeverity**](StudioFindingSeverity.md) |  | 
**message** | **str** | What is wrong, naming the terms, in English. | 
**message_code** | **str** | The sentence of &#x60;message&#x60; as a code: &#x60;DANGLING_DOMAIN&#x60; (&#x60;property&#x60;, &#x60;domain&#x60;), &#x60;DANGLING_RANGE&#x60; (&#x60;property&#x60;, &#x60;range&#x60;), &#x60;UNKNOWN_DATATYPE_RANGE&#x60; (&#x60;property&#x60;, &#x60;range&#x60;: a range that is no datatype the designer accepts), &#x60;DATATYPE_RANGE_NOT_DATATYPE&#x60; (&#x60;property&#x60;, &#x60;range&#x60;), &#x60;SUBCLASS_CYCLE&#x60; (&#x60;classes&#x60;, their names joined by \&quot; -&gt; \&quot;), &#x60;MISSING_LABEL&#x60; (&#x60;term&#x60;), &#x60;DUPLICATE_CLASS_LABEL&#x60;, &#x60;DUPLICATE_RELATIONSHIP_LABEL&#x60;, &#x60;DUPLICATE_ATTRIBUTE_LABEL&#x60; or &#x60;DUPLICATE_TERM_LABEL&#x60; (&#x60;count&#x60;, &#x60;label&#x60;), or &#x60;ISOLATED_CLASS&#x60; (&#x60;term&#x60;). Show &#x60;message&#x60; for a code you do not know. | 
**message_params** | **Dict[str, str]** | The values a coded sentence names, by placeholder: labels and IRI tails of terms (a class&#39;s label is followed by its IRI in parentheses when another class has the same label), version and revision numbers, counts, all as text. At most 10. | 
**iris** | **List[str]** | The IRIs involved, sorted. | 

## Example

```python
from coa_control_plane_server.models.studio_finding import StudioFinding

# TODO update the JSON string below
json = "{}"
# create an instance of StudioFinding from a JSON string
studio_finding_instance = StudioFinding.from_json(json)
# print the JSON string representation of the object
print(StudioFinding.to_json())

# convert the object into a dict
studio_finding_dict = studio_finding_instance.to_dict()
# create an instance of StudioFinding from a dict
studio_finding_from_dict = StudioFinding.from_dict(studio_finding_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


