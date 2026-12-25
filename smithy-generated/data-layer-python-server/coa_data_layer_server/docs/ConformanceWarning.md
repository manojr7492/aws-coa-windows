# ConformanceWarning

A warning raised when a result row does not conform to the expected SHACL shape, identifying the offending row and shape.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**row** | **float** | Index of the result row that failed conformance. | 
**shape** | **str** | Identifier of the SHACL shape that was violated. | 
**message** | **str** | Human-readable description of the conformance warning. | 
**component** | **str** | Local name of the SHACL constraint component that was violated (e.g. \&quot;MaxInclusiveConstraintComponent\&quot;). Optional technical detail used to group violations by constraint kind in the trace UI; never contains the offending row value. | [optional] 
**derived** | **bool** | True when the violated value was DERIVED by a SHACL-AF &#x60;sh:rule&#x60; at query time rather than asserted by a source row. Lets a consumer tell \&quot;the source data is bad\&quot; from \&quot;a rule inferred a value that then failed a check\&quot;. Derived triples are validated and discarded — they are never returned as query data. Absent/false means the value came from a row. | [optional] 
**focus_node** | **str** | IRI of the entity that failed the check, set only for a validation of the namespace graph (documents), where there is no result row. Absent for validation of a database result. | [optional] 
**rule** | **str** | Name of the rule, as shown on the Rules page, that the violated shape belongs to. Free text written by a steward; never contains a row value. Absent for rules published before shapes carried their rule&#39;s name. | [optional] 

## Example

```python
from coa_data_layer_server.models.conformance_warning import ConformanceWarning

# TODO update the JSON string below
json = "{}"
# create an instance of ConformanceWarning from a JSON string
conformance_warning_instance = ConformanceWarning.from_json(json)
# print the JSON string representation of the object
print(ConformanceWarning.to_json())

# convert the object into a dict
conformance_warning_dict = conformance_warning_instance.to_dict()
# create an instance of ConformanceWarning from a dict
conformance_warning_from_dict = ConformanceWarning.from_dict(conformance_warning_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


