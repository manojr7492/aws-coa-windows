# StudioRulesCheck

The Active rules of Governance > Rules compared with the draft. A term is removed or renamed only when the version the draft was built on has it, so a rule about the terms of another ontology of the namespace is not listed. A rule is read by its class, the properties and classes its SHACL or spec names and the datatypes it checks; the SPARQL of a rule is not read. Best effort, as a data section is: `error` says it could not be checked.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**active** | **float** | How many rules are Active. | [optional] 
**removed** | [**StudioRuleGroup**](StudioRuleGroup.md) |  | [optional] 
**renamed** | [**StudioRuleGroup**](StudioRuleGroup.md) |  | [optional] 
**datatypes** | [**StudioRuleGroup**](StudioRuleGroup.md) |  | [optional] 
**error** | **str** | Why the section could not be checked (\&quot;The rules could not be checked.\&quot;); absent when it was. | [optional] 
**error_code** | **str** | The code of &#x60;error&#x60;, &#x60;RULES_UNCHECKED&#x60;; absent when it was checked. | [optional] 

## Example

```python
from coa_control_plane_server.models.studio_rules_check import StudioRulesCheck

# TODO update the JSON string below
json = "{}"
# create an instance of StudioRulesCheck from a JSON string
studio_rules_check_instance = StudioRulesCheck.from_json(json)
# print the JSON string representation of the object
print(StudioRulesCheck.to_json())

# convert the object into a dict
studio_rules_check_dict = studio_rules_check_instance.to_dict()
# create an instance of StudioRulesCheck from a dict
studio_rules_check_from_dict = StudioRulesCheck.from_dict(studio_rules_check_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


