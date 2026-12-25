# DryRunViolationExample

One example offending instance/row found when a Rule is validated against a sample of data (a \"dry-run\"). Mirrors the serve-side ConformanceWarning so the authoring preview renders the same focus-node detail the Playground shows.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**focus_node** | **str** | The offending focus node (instance IRI) or, for structured data, the row identity/index that failed the shape. | 
**shape_uri** | **str** | SHACL shape URI that flagged the violation. | [optional] 
**message** | **str** | Human-readable SHACL result message. | [optional] 

## Example

```python
from coa_control_plane_server.models.dry_run_violation_example import DryRunViolationExample

# TODO update the JSON string below
json = "{}"
# create an instance of DryRunViolationExample from a JSON string
dry_run_violation_example_instance = DryRunViolationExample.from_json(json)
# print the JSON string representation of the object
print(DryRunViolationExample.to_json())

# convert the object into a dict
dry_run_violation_example_dict = dry_run_violation_example_instance.to_dict()
# create an instance of DryRunViolationExample from a dict
dry_run_violation_example_from_dict = DryRunViolationExample.from_dict(dry_run_violation_example_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


