# StudioRuleTerm

A term of the version the draft was built on that a rule names and the draft no longer has under that IRI.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**iri** | **str** | The term&#39;s IRI. | 
**label** | **str** | Its label in that version. | [optional] 
**new_iri** | **str** | Where the draft renamed or merged it; absent for a removed term. | [optional] 

## Example

```python
from coa_control_plane_server.models.studio_rule_term import StudioRuleTerm

# TODO update the JSON string below
json = "{}"
# create an instance of StudioRuleTerm from a JSON string
studio_rule_term_instance = StudioRuleTerm.from_json(json)
# print the JSON string representation of the object
print(StudioRuleTerm.to_json())

# convert the object into a dict
studio_rule_term_dict = studio_rule_term_instance.to_dict()
# create an instance of StudioRuleTerm from a dict
studio_rule_term_from_dict = StudioRuleTerm.from_dict(studio_rule_term_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


